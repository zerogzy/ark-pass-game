// 仓库界面：按星级分类、筛选、排序，同款叠成一摞，重复的留下磨损最低的、其余回收。算法在 warehouse-list.js。
import { DEFAULTS, GROUPS, SORTS, countGroups, filterShelf, priceOf, readShelf, sortStacks, spareOf, stackShelf } from './warehouse-list.js?v=20261229-84';
import { wearGrade } from './pass-traits.js?v=20261229-84';

const $ = (selector) => document.querySelector(selector);
const MEMORY = 'ark-warehouse';
/** 先画这么多摞，滑到底再接着画，几千张也不卡。 */
const PAGE = 90;
const STAGES = { all: '全部阶段', 1: '精一', 2: '精二' };
const STYLES = { all: '全部款式', plain: '素面', special: '特殊款式和大隐藏' };

const number = (value) => Number(value).toLocaleString('zh-CN');
const labelOf = (group) => (group === 'all' ? '全部' : group === 'hidden' ? '大隐藏' : `${group}★`);
const toneOf = (group) => (group === 'hidden' ? ' r-ultimate' : group === 'all' ? '' : ` s-${group}`);
const optionsOf = (names, chosen) => Object.entries(names).map(([value, name]) => `<option value="${value}"${value === String(chosen) ? ' selected' : ''}>${name}</option>`).join('');

/** 上次选的排序和归组记在本机；筛选条件每次从全部开始，免得以为卡不见了。 */
function recall() {
  try {
    const { sort, stack } = JSON.parse(localStorage.getItem(MEMORY)) || {};
    return { ...DEFAULTS, ...(SORTS[sort] ? { sort } : {}), ...(typeof stack === 'boolean' ? { stack } : {}) };
  } catch {
    return { ...DEFAULTS };
  }
}

/**
 * read() 给出 { instances, cardMap, shown, unlocked, total }，shown 是正在展示的那张卡的编号；passTile、finishOf 同 app.js；
 * recycle(ids) 提交回收并换上新存档，返回 { recycled, gain }；openCard(id, onClose) 打开检视。
 */
export function createWarehouse({ read, esc, passTile, finishOf, recycle, openCard, openModal, closeModal, showToast, onError }) {
  const refs = { summary: $('#inventorySummary'), bar: $('#warehouseBar'), list: $('#inventoryList'), tidy: $('#warehouseTidy') };
  const options = recall();
  let shelf = [];
  let stacks = [];
  let drawn = 0;
  let shown = null;

  const nameOf = ({ card, item }) => card?.name || item.key;
  const narrowed = () => options.star !== 'all' || options.stage !== 'all' || options.finish !== 'all';

  function remember() {
    try {
      localStorage.setItem(MEMORY, JSON.stringify({ sort: options.sort, stack: options.stack }));
    } catch { /* 存不了就下次重选 */ }
  }

  function renderBar() {
    const counts = countGroups(shelf, options);
    const chips = ['all', ...GROUPS].map((group) => {
      const count = group === 'all' ? Object.values(counts).reduce((sum, value) => sum + value, 0) : counts[group];
      const on = String(options.star) === String(group);
      const off = !count && !on ? ' disabled' : '';
      return `<button class="wh-chip${toneOf(group)}" type="button" data-star="${group}" aria-pressed="${on}"${off}><b>${labelOf(group)}</b><span>${number(count)}</span></button>`;
    });
    const picker = (key, names, label) => `<select class="wh-pick" data-pick="${key}" aria-label="${label}">${optionsOf(names, options[key])}</select>`;
    refs.bar.innerHTML = `
      <div class="wh-chips" role="group" aria-label="按星级分类">${chips.join('')}</div>
      <div class="wh-tools">
        ${picker('stage', STAGES, '阶段')}
        ${picker('finish', STYLES, '款式')}
        ${picker('sort', SORTS, '排序')}
        <button class="wh-pick wh-stack" type="button" data-stack aria-pressed="${options.stack}">同款叠放</button>
      </div>`;
  }

  function tileOf(stack, index) {
    const [first] = stack;
    return passTile(first.card, first.item, { key: first.item.key, attrs: `data-stack-index="${index}"`, count: stack.length, lazy: index > 11 });
  }

  /** 接着画下一页。 */
  function drawMore() {
    if (drawn >= stacks.length) return;
    const from = drawn;
    drawn = Math.min(stacks.length, drawn + PAGE);
    refs.list.insertAdjacentHTML('beforeend', stacks.slice(from, drawn).map((stack, n) => tileOf(stack, from + n)).join(''));
  }

  function renderList() {
    const picked = filterShelf(shelf, options);
    stacks = sortStacks(stackShelf(picked, options.stack), options.sort);
    drawn = 0;
    refs.list.innerHTML = stacks.length ? '' : `<div class="empty">${shelf.length ? '没有符合条件的通行证。' : '还没有通行证。去“抽通行证”抽一发吧。'}</div>`;
    drawMore();
    const spare = spareOf(picked, { shown, special: true }).length;
    refs.tidy.hidden = !shelf.length;
    refs.tidy.disabled = !spare;
    refs.tidy.querySelector('span').textContent = spare ? number(spare) : '';
  }

  function render() {
    const data = read();
    shelf = readShelf(data.instances, data.cardMap, finishOf);
    shown = data.shown;
    refs.summary.textContent = `已点亮 ${data.unlocked} / ${data.total} · 持有 ${number(shelf.length)} 张`;
    refs.bar.hidden = !shelf.length;
    renderBar();
    renderList();
  }

  function change(patch) {
    Object.assign(options, patch);
    remember();
    renderBar();
    renderList();
  }

  /** 提交回收。按钮点一次就停用，出错再放开。 */
  async function submit(entries, button) {
    button.disabled = true;
    try {
      const { recycled, gain } = await recycle(entries.map(({ item }) => Number(item.instance_id)));
      closeModal();
      showToast(`已回收 ${number(recycled)} 张，得到 ${number(gain)} 缘元。`, 'success');
    } catch (error) {
      button.disabled = false;
      onError(error);
    }
  }

  /** 整理重复卡：先列出每一类回收几张、值多少，确认了才回收。只动当前筛选出来的。 */
  function openTidy() {
    const picked = filterShelf(shelf, options);
    const rare = spareOf(picked, { shown, special: true }).some(({ card, finish }) => finish || card?.hidden);
    let special = rare && !spareOf(picked, { shown }).length;
    openModal('整理重复通行证', '<div id="whTidy" class="wh-tidy"></div>');
    const root = $('#whTidy');

    const paint = () => {
      const spare = spareOf(picked, { shown, special });
      const rows = GROUPS.map((group) => [group, spare.filter((entry) => entry.group === group)]).filter(([, list]) => list.length);
      root.innerHTML = `
        <p class="modal-note">${narrowed() ? '只整理当前筛选出来的。' : ''}同一位干员、同一阶段、同一种款式算同款：每款留下磨损最低的一张，其余回收。正在展示的不会回收，图鉴点亮的记录不变。</p>
        <div class="wh-rows">${rows.map(([group, list]) => `<div class="wh-row${toneOf(group)}"><b>${labelOf(group)}</b><span>${number(list.length)} 张</span><em>+${number(priceOf(list))}</em></div>`).join('') || '<div class="empty">素面卡里没有重复的。</div>'}</div>
        ${rare ? `<label class="rule-row"><span>特殊款式和大隐藏也一起整理</span><input type="checkbox" data-special${special ? ' checked' : ''}></label>` : ''}
        <div class="modal-actions">
          <button class="btn" type="button" data-cancel>取消</button>
          <button class="btn primary" type="button" data-go${spare.length ? '' : ' disabled'}>回收 ${number(spare.length)} 张，得 ${number(priceOf(spare))} 缘元</button>
        </div>`;
      root.querySelector('[data-cancel]').addEventListener('click', closeModal);
      root.querySelector('[data-go]').addEventListener('click', (event) => submit(spare, event.currentTarget));
      root.querySelector('[data-special]')?.addEventListener('change', (event) => {
        special = event.target.checked;
        paint();
      });
    };
    paint();
  }

  /** 打开一摞：列出每一张的磨损和钢印号，点一张看 3D，也可以只整理这一款。 */
  function openStack(stack) {
    const [first] = stack;
    const spare = spareOf(stack, { shown, special: true });
    const rows = stack.map(({ item }, index) => {
      const wear = Number(item.wear_float) || 0;
      const mark = Number(item.instance_id) === Number(shown) ? '展示中' : index ? '' : '磨损最低';
      return `<button class="wh-copy" type="button" data-copy="${esc(item.instance_id)}">
        <b>#${String(Number(item.serial_number) || 0).padStart(4, '0')}</b>
        <span>${wearGrade(wear)} · ${(wear * 100).toFixed(2)}%</span>
        <i>${mark}</i>
        <em>+${number(Math.floor(Number(item.resale) || 0))}</em>
      </button>`;
    }).join('');
    openModal(`${nameOf(first)} · ${stack.length} 张`, `<div id="whStack" class="wh-tidy">
      <div class="wh-rows wh-copies">${rows}</div>
      <div class="modal-actions">
        <button class="btn" type="button" data-cancel>关闭</button>
        <button class="btn primary" type="button" data-go${spare.length ? '' : ' disabled'}>只留磨损最低的，回收 ${number(spare.length)} 张得 ${number(priceOf(spare))}</button>
      </div></div>`);
    const root = $('#whStack');
    root.querySelector('[data-cancel]').addEventListener('click', closeModal);
    root.querySelector('[data-go]').addEventListener('click', (event) => submit(spare, event.currentTarget));
    root.addEventListener('click', (event) => {
      const copy = event.target.closest('[data-copy]');
      if (!copy) return;
      closeModal();
      openCard(copy.dataset.copy, () => openStack(stack));
    });
  }

  function open(tile) {
    const stack = stacks[Number(tile.dataset.stackIndex)];
    if (!stack) return;
    if (stack.length > 1) openStack(stack);
    else openCard(stack[0].item.instance_id);
  }

  refs.bar.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-star]');
    if (chip) change({ star: chip.dataset.star });
    else if (event.target.closest('[data-stack]')) change({ stack: !options.stack });
  });
  refs.bar.addEventListener('change', (event) => {
    const { pick } = event.target.dataset;
    if (pick) change({ [pick]: event.target.value });
  });
  refs.tidy.addEventListener('click', openTidy);
  refs.list.addEventListener('click', (event) => {
    const tile = event.target.closest('.pass-tile');
    if (tile) open(tile);
  });
  refs.list.addEventListener('keydown', (event) => {
    const tile = event.target.closest('.pass-tile');
    if (!tile || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    open(tile);
  });
  new IntersectionObserver(([entry]) => entry.isIntersecting && drawMore(), { rootMargin: '900px' }).observe($('#warehouseEnd'));

  return { render };
}
