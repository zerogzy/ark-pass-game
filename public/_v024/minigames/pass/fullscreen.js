// 全屏：优先用浏览器自己的全屏，不支持或被拦下时改用沉浸模式（只收起页面上下的留白）。
const root = document.documentElement;
const current = () => document.fullscreenElement || document.webkitFullscreenElement || null;

/** button 是切换按钮。返回 { quit() 退出沉浸模式并返回刚才是不是开着, leave() 两种都退出 }。 */
export function createFullscreen(button, showToast) {
  let pending = false;

  function sync() {
    const native = Boolean(current());
    if (native) root.classList.remove('immersive');
    const compact = root.classList.contains('immersive');
    const active = native || compact;
    const label = compact ? '退出沉浸模式' : active ? '退出全屏' : '进入全屏';
    root.classList.toggle('expanded-view', active);
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function immerse() {
    if (current() || root.classList.contains('immersive')) return;
    root.classList.add('immersive');
    sync();
    showToast('浏览器未开启全屏，已切换到沉浸模式。再点一次可退出。');
  }

  function quit() {
    const was = root.classList.contains('immersive');
    root.classList.remove('immersive');
    sync();
    return was;
  }

  const exitNative = () => (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);

  async function toggle() {
    if (pending || quit()) return;
    const enter = root.requestFullscreen || root.webkitRequestFullscreen;
    const exiting = Boolean(current());
    const enabled = document.fullscreenEnabled ?? document.webkitFullscreenEnabled;
    if (!exiting && (!enter || enabled === false)) {
      immerse();
      return;
    }
    pending = true;
    try {
      await (exiting ? exitNative() : enter.call(root));
    } catch {
      if (!exiting) immerse();
      else if (current()) showToast('请用系统返回键或 Esc 退出全屏。', 'error');
    } finally {
      pending = false;
      sync();
    }
  }

  button.addEventListener('click', toggle);
  for (const type of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(type, sync);
  document.addEventListener('webkitfullscreenerror', (event) => {
    if (event.target === root || event.target === document) immerse();
  });
  sync();

  return {
    quit,
    leave() {
      quit();
      if (!current()) return;
      try {
        Promise.resolve(exitNative()).catch(() => {}).then(sync);
      } catch { /* 退不出来就算了 */ }
    },
  };
}
