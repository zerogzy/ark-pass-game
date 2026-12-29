// 首页「玩法」区：九宫对弈和残响远征两张海报，底下一行状态从服务器取。点击由 home.js 按 data-home-view 打开。
const CARDS = [
  {
    view: 'duel',
    title: '九宫对弈',
    line: '三乘三，一子翻盘',
    // 棋盘样的九个方块，盒面印刷的感觉
    print: '<svg viewBox="0 0 64 64"><path d="M0 0h18v18H0zM46 0h18v18H46zM23 23h18v18H23zM0 46h18v18H0zM23 46h18v18H23z"/><path d="M24.500 1.500h15v15h-15zM1.500 24.500h15v15h-15zM47.500 24.500h15v15h-15zM47.500 47.500h15v15h-15z" fill="none" stroke="currentColor" stroke-width="3"/></svg>',
  },
  {
    view: 'expedition',
    title: '残响远征',
    line: '带上干员，走到最深处',
    print: '',
  },
];

export function createPlayCards({ root, api, esc }) {
  root.innerHTML = CARDS.map(({ view, title, line, print }) => `
    <button class="play-card is-${view}" type="button" data-home-view="${view}">
      <span class="play-card-print" aria-hidden="true">${print}</span>
      <span class="play-card-cast"><img src="./media/play/${view}.webp?v=20261229-85" alt="" decoding="async" draggable="false"></span>
      <strong>${title}</strong>
      <span class="play-card-line">${esc(line)}</span>
    </button>`).join('');

  return {
    /** 取最新的状态；取不到就留着现在的那句。 */
    async refresh() {
      let summary;
      try {
        summary = await api('play_summary', {});
      } catch {
        return;
      }
      for (const { view } of CARDS) {
        const { line, hot } = summary[view] || {};
        const card = root.querySelector(`[data-home-view="${view}"]`);
        if (line) card.querySelector('.play-card-line').textContent = line;
        card.classList.toggle('is-hot', Boolean(hot));
      }
    },
  };
}
