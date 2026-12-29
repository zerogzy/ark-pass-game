// 长列表只把屏幕附近的几行放在页面里，上下用空白撑着；几千张卡和几十张一样快。用于每一格一样高的网格。
/** 屏幕外面多留几屏，快速滑动时不露白。 */
const SPARE = 1.2;

/**
 * list 是网格，scroller 是带着它滚动的元素，draw(第几个) 返回这一格的 HTML（只有一个根元素）。
 * 返回 { reset(count) }：内容换了就调用，count 是一共有几格。
 */
export function createTileWindow({ list, scroller, draw }) {
  let count = 0;
  let columns = 1;
  let pitch = 0;
  let from = 0;
  let to = 0;
  let frame = 0;

  const html = (start, end) => Array.from({ length: Math.max(0, end - start) }, (_, n) => draw(start + n)).join('');

  /** 一行有几格、行距多少，按已经画出来的第一格量。 */
  function measure() {
    const first = list.firstElementChild;
    if (!first?.offsetHeight) return false;
    const style = getComputedStyle(list);
    columns = Math.max(1, style.gridTemplateColumns.split(' ').length);
    pitch = first.offsetHeight + (parseFloat(style.rowGap) || 0);
    return true;
  }

  /** 按现在滚到的位置，去掉离得远的行，补上靠近的行。留下的格子不动，图片不用重新载入。 */
  function place() {
    frame = 0;
    if (!count || !pitch || !list.offsetParent) return;
    const view = scroller.clientHeight;
    const above = scroller.getBoundingClientRect().top - list.getBoundingClientRect().top;
    const rows = Math.ceil(count / columns);
    const top = Math.min(Math.max(0, Math.floor((above - view * SPARE) / pitch)), rows - 1);
    const bottom = Math.min(rows, Math.max(top + 1, Math.ceil((above + view * (1 + SPARE)) / pitch)));
    const start = top * columns;
    const end = Math.min(count, bottom * columns);
    if (start === from && end === to) return;
    if (start >= to || end <= from) list.innerHTML = html(start, end);
    else {
      for (let n = from; n < start; n += 1) list.firstElementChild.remove();
      for (let n = to; n > end; n -= 1) list.lastElementChild.remove();
      if (start < from) list.insertAdjacentHTML('afterbegin', html(start, from));
      if (end > to) list.insertAdjacentHTML('beforeend', html(to, end));
    }
    [from, to] = [start, end];
    list.style.paddingTop = `${top * pitch}px`;
    list.style.paddingBottom = `${(rows - bottom) * pitch}px`;
  }

  const later = () => {
    frame ||= requestAnimationFrame(place);
  };
  scroller.addEventListener('scroll', later, { passive: true });
  new ResizeObserver(() => {
    if (count && measure()) later();
  }).observe(scroller);

  return {
    reset(next) {
      const { scrollTop } = scroller;
      count = next;
      from = 0;
      to = Math.min(count, 24);
      list.style.padding = '';
      list.innerHTML = html(from, to);
      if (!measure()) return;
      // 先撑到该有的高度，滚到的位置才留得住。
      list.style.paddingBottom = `${Math.ceil((count - to) / columns) * pitch}px`;
      scroller.scrollTop = scrollTop;
      place();
    },
  };
}
