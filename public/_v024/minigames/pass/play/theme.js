// 明暗和嵌入状态，放在 <head> 里直接执行，样式出来之前就定好，免得闪一下。规则和主站 app.js 的 readStoredTheme() 一致。
window.applyPlayTheme = () => {
  let theme = null;
  try {
    theme = localStorage.getItem('ark-theme');
  } catch { /* 读不到就跟随系统 */ }
  if (theme !== 'light' && theme !== 'dark') {
    const night = window.ArkApp?.isNight?.() ?? matchMedia('(prefers-color-scheme: dark)').matches;
    theme = night ? 'dark' : 'light';
  }
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#16191e' : '#ffffff');
  window.ArkApp?.setDark?.(dark);
};
window.applyPlayTheme();
document.documentElement.classList.toggle('in-host', window.parent !== window);

// 主站换了明暗，或者系统换了明暗，都跟着变。
window.addEventListener('storage', (event) => {
  if (event.key === 'ark-theme') window.applyPlayTheme();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', window.applyPlayTheme);
