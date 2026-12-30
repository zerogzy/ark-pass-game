// 抽卡页中间的待机盒子：先垫一张平面盒面，3D 就绪后换成能转动的真盒子。
// 不支持 WebGL、加载失败或系统要求减少动态效果时，就一直用平面盒面。
import { coatOf, packUrl } from './box-art.js?v=20261230-88';
import { artFonts } from './sheet.js?v=20261230-88';

export function createDrawStage(host) {
  let viewer = null;
  let failed = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let shown = null;
  let visible = false;
  let ticket = 0;

  const drop = () => {
    failed = true;
    viewer = null;
    host.classList.remove('live');
  };

  /** 切到这一期的盒子；同一期重复调用只会恢复播放。pool 的格式见 reveal.js 的 playReveal()。 */
  async function show(pool) {
    visible = true;
    if (shown === pool.number) {
      viewer?.pause(false);
      return;
    }
    shown = pool.number;
    ticket += 1;
    const mark = ticket;
    host.style.setProperty('--coat', coatOf(pool, 1).base);
    host.setAttribute('aria-label', `${pool.name}的盒子，左右拖动可以转着看`);
    await artFonts();
    if (mark !== ticket) return;
    host.style.setProperty('--pack', packUrl(pool, 480));
    if (failed) return;
    try {
      const { createShowcase } = await import('./unbox.js?v=20261230-88');
      if (mark !== ticket || failed) return;
      viewer ||= createShowcase(host, drop);
      viewer.pause(false);
      host.classList.add('live');
      await viewer.setPool(pool);
      if (!visible) viewer?.pause(true);
    } catch (error) {
      console.warn('待机盒子改用平面图：', error.message);
      viewer?.dispose();
      drop();
    }
  }

  /** 离开抽卡页或盖上开盒动画时停下来，不占显卡。 */
  function hide() {
    visible = false;
    viewer?.pause(true);
  }

  return { show, hide };
}
