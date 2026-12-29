// 清掉早先版本留在浏览器里的后台脚本和缓存，不然会一直拿到旧页面。
export async function cleanupLegacyWorkers() {
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations
        .filter((registration) => registration.scope.includes('/_v024/minigames/pass/'))
        .map((registration) => registration.unregister()));
    }
  } catch {
    /* service worker cleanup is best-effort */
  }
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys
        .filter((key) => /pelican|ri-pass/i.test(key))
        .map((key) => caches.delete(key)));
    }
  } catch {
    /* cache cleanup is best-effort */
  }
}
