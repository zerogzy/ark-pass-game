// 在线更新：安卓 APP 的新版安装包，以及长时间没刷新的旧页面。提示的样子在 update.css。
import { CAST, artOf } from './intro-scene.js?v=20261229-85';

const CHECK_GAP = 5 * 60000;
const LATER_MS = 24 * 3600000;
const LATER_KEY = 'ark-update-later';

const FAILURES = {
  network: '下载失败，请检查网络后再试。',
  blocked: '没有允许安装应用，暂时无法更新。',
  cancelled: '已取消更新。',
  storage: '手机空间不足，清理后再试。',
  conflict: '安装包签名与当前 APP 不一致，无法更新，请联系管理员。',
  install: '安装失败，请稍后再试。',
};

/** 今天点过「稍后」的内容先不再弹。 */
function snoozed(id) {
  try {
    const [saved, time] = (localStorage.getItem(LATER_KEY) || '').split('|');
    return saved === id && Date.now() - Number(time) < LATER_MS;
  } catch {
    return false;
  }
}

function snooze(id) {
  try { localStorage.setItem(LATER_KEY, `${id}|${Date.now()}`); } catch { /* 存不了就下次再提示 */ }
}

export function createUpdater({ esc, showToast, openModal, closeModal, canPrompt }) {
  const shell = window.ArkApp;
  // 1.0.0 的外壳没有版本接口，也不能自己更新
  const current = shell?.versionCode ? shell.versionCode() : 1;
  const row = document.querySelector('#meApp');
  const entryLink = document.querySelector('#entryApp');
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let release = null;
  let checkedAt = 0;

  const outdated = () => Boolean(shell && release && release.version_code > current);

  function render() {
    const show = Boolean(release) && !isApple;
    row.classList.toggle('hidden', !show);
    entryLink.classList.toggle('hidden', !show || Boolean(shell));
    if (!show) return;
    row.querySelector('span').textContent = shell ? '检查更新' : '下载安卓 APP';
    row.querySelector('.me-value').textContent = outdated() ? `有新版 ${release.version_name}` : `v${release.version_name}`;
  }

  async function loadRelease() {
    const response = await fetch('./api/app_release', { cache: 'no-store' });
    if (!response.ok) throw new Error('暂时查不到新版本，请稍后再试。');
    ({ release } = await response.json());
    render();
  }

  /** 服务器上的首页不再引用当前这份 app.js，说明页面已经旧了。 */
  async function pageOutdated() {
    const script = document.querySelector('script[src*="app.js"]').getAttribute('src');
    const response = await fetch('./', { cache: 'no-store' });
    if (!response.ok) return false;
    const html = await response.text();
    return html.includes('app.js') && !html.includes(script);
  }

  /** 上面是一位干员和版本号，下面是说明和按钮。没有 action 就只给一个“知道了”。 */
  function prompt({ id, title, kicker, hero, plain = false, body, action, onConfirm }) {
    const actor = CAST[Math.floor(Math.random() * CAST.length)];
    openModal(title, `<div class="up">
      <div class="up-hero" aria-hidden="true">
        <div class="up-actor" style="--actor:url('${artOf(actor.id).figure}')"></div>
        <div class="up-text"><span class="up-kicker">${kicker}</span><b class="up-version${plain ? ' word' : ''}">${hero}</b></div>
      </div>
      <div class="up-body">${body}
        <div class="up-actions">
          ${action ? '<button class="in-guest" type="button" data-update="later">稍后</button>' : ''}
          <button class="in-go" type="button" data-update="${action ? 'now' : 'later'}">${action || '知道了'}</button>
        </div>
      </div>
    </div>`);
    const root = document.querySelector('#modalBody');
    root.querySelector('[data-update="later"]').addEventListener('click', () => {
      snooze(id);
      closeModal();
    });
    root.querySelector('[data-update="now"]')?.addEventListener('click', (event) => onConfirm(event.currentTarget));
  }

  function promptApp() {
    const common = { id: `app-${release.version_code}`, title: `发现新版本 ${release.version_name}`, kicker: 'NEW VERSION', hero: esc(release.version_name) };
    if (!shell.update) {
      prompt({ ...common, body: `<h4>发现新版本</h4><p class="up-fine">当前 APP 还不支持在线更新。请用手机浏览器打开 ${esc(location.host)}，在登录页下载新版安装，存档不受影响。</p>` });
      return;
    }
    const notes = release.notes.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    prompt({
      ...common,
      body: `<h4>更新内容</h4><ul class="up-notes">${notes.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
        <p class="up-fine">安装包 ${Math.max(1, Math.round(release.size / 1024))} KB，装完重新打开就好，存档不受影响。</p>`,
      action: '立即更新',
      onConfirm(button) {
        button.disabled = true;
        button.classList.add('working');
        button.textContent = '正在下载';
        shell.update();
      },
    });
  }

  function promptPage() {
    prompt({
      id: 'page',
      title: '页面有更新',
      kicker: 'UPDATE READY',
      hero: '新内容<br>已上线',
      plain: true,
      body: '<h4>页面有更新</h4><p class="up-fine">刷新一下就能用上，几秒钟的事，存档不受影响。</p>',
      action: '马上刷新',
      onConfirm: () => location.reload(),
    });
  }

  /** 启动时和回到前台时自动检查，失败不打扰玩家。 */
  async function check() {
    if (Date.now() - checkedAt < CHECK_GAP) return;
    checkedAt = Date.now();
    try {
      await loadRelease();
      const stale = await pageOutdated();
      if (!canPrompt()) checkedAt = 0;
      else if (outdated() && !snoozed(`app-${release.version_code}`)) promptApp();
      else if (stale && !snoozed('page')) promptPage();
    } catch {
      checkedAt = 0;
    }
  }

  // APP 下载或安装的结果：installing 表示系统安装界面已打开，其余是失败原因
  window.arkUpdate = (status) => {
    if (status !== 'installing') showToast(FAILURES[status] || FAILURES.install, status === 'cancelled' ? '' : 'error');
    const button = document.querySelector('[data-update="now"]');
    if (!button || !button.disabled) return;
    button.disabled = status === 'installing';
    button.classList.remove('working');
    button.textContent = status === 'installing' ? '等待安装' : '重新下载';
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });

  return {
    check,
    /** 「我的」页那一行：浏览器里直接下载，APP 里手动检查安装包和页面有没有更新。 */
    async open() {
      if (!shell) {
        location.assign('./api/app_download');
        return;
      }
      try {
        await loadRelease();
        if (outdated()) promptApp();
        else if (await pageOutdated()) promptPage();
        else showToast('已经是最新版本。', 'success');
      } catch (error) {
        showToast(error instanceof TypeError ? '网络连接失败，请稍后再试。' : error.message, 'error');
      }
    },
  };
}
