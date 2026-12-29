// 外壳零件的样例页，给写玩法页面的人看用法；合并时会和 demo.html 一起删掉，别处不要引用。
import {
  ask, createTabs, esc, getBalance, icon, onShow, openSheet, pushBack, run, setBalance, sound, toast,
} from './shell.js?v=20261229-85';

const $ = (selector) => document.querySelector(selector);

/** 二级页：盖一块面板，登记一级返回。 */
function openSub() {
  const page = document.createElement('section');
  page.className = 'pl-panel';
  page.id = 'sub';
  page.innerHTML = `<div class="pl-panel-head"><h2>二级页</h2><button class="btn small" type="button">收起</button></div>
    <p class="pl-text">按返回键先收起这里，再按才回主站。</p>`;
  $('#stage').prepend(page);
  const release = pushBack(() => page.remove());
  page.querySelector('.btn').addEventListener('click', () => {
    release();
    page.remove();
  });
}

const DEMOS = {
  reward() {
    sound.play('coin');
    setBalance((getBalance() || 0) + 1240);
    toast('赢下今日对局，到账 40 缘元', 'good');
  },
  busy: (button) => run(button, async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast('好了');
  }),
  fail: (button) => run(button, async () => {
    throw Object.assign(new Error('这一格已经有棋子了。'), { status: 400 });
  }),
  async ask() {
    const sure = await ask({ title: '认输吗', text: '这一局会算作输掉。', ok: '认输', cancel: '再想想', danger: true });
    toast(sure ? '已认输' : '接着下');
  },
  sheet: () => openSheet({
    title: '开局规约',
    note: '2 条',
    body: `<div class="pl-rows">
      <div class="pl-row"><span class="pl-tag is-coat">同数</span><p class="pl-text">两条以上的边和相邻棋子点数相同，就把它们一起翻过来。</p></div>
      <div class="pl-row"><span class="pl-tag is-coat">共鸣</span><p class="pl-text">同阵营的棋子越多，四边的点数越高。</p></div>
    </div>`,
    foot: '<button class="btn foil" type="button" data-act="go">开始对局</button>',
    actions: {
      go(button, sheet) {
        sheet.close();
        toast('对局开始');
      },
    },
  }),
  wide: () => openSheet({ title: '宽弹层', wide: true, body: `<p class="pl-text">${'电脑上放牌组、地图这类宽内容。'.repeat(30)}</p>` }),
  toast: () => toast('提示条，两秒多自己消失'),
  sub: openSub,
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-demo], [data-play]');
  if (button?.dataset.demo) DEMOS[button.dataset.demo](button);
  else if (button) sound.play(button.dataset.play);
});

$('#sounds').innerHTML = Object.entries({
  place: '落子', flip: '翻面', draw: '抽牌', hit: '命中', guard: '格挡', coin: '到账', win: '获胜', lose: '失败',
}).map(([name, label]) => `<button class="btn small" type="button" data-sfx="none" data-play="${name}">${label}</button>`).join('');

$('#rows').innerHTML = [['PASS-1F0A', 'char_010_chen', 1180], ['很长很长很长很长的昵称<b>', 'char_103_angel', 1096], ['我自己', 'char_113_cqbw', 1024]]
  .map(([name, id, score], index) => `<button class="pl-row${index === 2 ? ' is-me' : ''}" type="button">
    <span class="pl-row-no">${index + 1}</span>
    <span class="pl-row-art"><img src="../media/bust/${id}_1.webp?v=20261229-85" alt="" loading="lazy"></span>
    <span class="pl-row-copy"><b>${esc(name)}</b><small>胜 12 · 负 5</small></span>
    <span class="pl-price">${score}</span>${icon('chevron')}
  </button>`).join('');

$('#empty').innerHTML = `<div class="pl-empty">${icon('cards')}<b>还没有牌组</b><span>挑五张通行证组一套</span><button class="btn primary" type="button">去组牌</button></div>`;

const nav = $('.pl-tabs');
nav.insertAdjacentHTML('beforeend', [['play', 'grid', '对局'], ['deck', 'cards', '牌组'], ['rank', 'flag', '擂台']]
  .map(([name, glyph, label]) => `<button class="pl-tab" type="button" data-tab="${name}">${icon(glyph)}<span>${label}</span></button>`).join(''));
const setTab = createTabs(nav, (name) => setTab(name));
setTab('play');
onShow(() => {
  if (getBalance() === undefined) setBalance(100, { quiet: true });
});
