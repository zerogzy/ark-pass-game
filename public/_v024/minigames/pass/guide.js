// 首页的轮播、系统公告和活动。内容在 guide-content.js，这里负责画出来、自动翻页和拖动。
import { GUIDE_EVENTS, GUIDE_NOTICES, GUIDE_SLIDES } from './guide-content.js?v=20261230-87';
import { castPicture } from './play-art.js?v=20261230-87';

const $ = (selector) => document.querySelector(selector);
const AUTO_MS = 5500;
const NOTICE_KINDS = { 更新: 'update', 活动: 'activity' };
const kindClass = (kind) => NOTICE_KINDS[kind] || 'announce';

/** active() 说明现在是不是停在首页；openView(页面) 换页；openWelfare() 打开签到弹窗。 */
export function createGuide({ esc, openModal, closeModal, openView, openWelfare, active }) {
  const refs = {
    track: $('#guideTrack'),
    carousel: $('.guide-carousel'),
    viewport: $('.guide-carousel-viewport'),
    dots: $('#guideDots'),
    counter: $('#guideCounter'),
    notices: $('#noticeList'),
    events: $('#eventList'),
    modal: $('#modal'),
    modalBody: $('#modalBody'),
  };
  let at = 0;
  let drag = null;
  let holdUntil = 0;

  function openInfo(title, detail) {
    const html = esc(detail).replace(/\n/g, '<br>');
    openModal(title, `<p class="modal-note">${html}</p><div class="modal-actions"><button id="guideInfoClose" class="btn" type="button">知道了</button></div>`);
    refs.modalBody.querySelector('#guideInfoClose').addEventListener('click', closeModal);
  }

  const openNotice = (notice) => openInfo(`${notice.kind} · ${notice.title}`, notice.detail);

  function openMore(title, rows) {
    openModal(title, `<div class="guide-more-list">${rows.join('')}</div><div class="modal-actions"><button id="guideMoreClose" class="btn" type="button">关闭</button></div>`);
    refs.modalBody.querySelector('#guideMoreClose').addEventListener('click', closeModal);
  }

  const noticeItem = (notice) => `
    <article class="guide-more-item">
      <div class="guide-more-head">
        <span class="notice-tag kind-${kindClass(notice.kind)}">${esc(notice.kind)}</span>
        <strong>${esc(notice.title)}</strong>
        <span class="notice-date">${esc(notice.date)}</span>
      </div>
      <p>${esc(notice.detail)}</p>
    </article>`;

  const eventItem = (event) => `
    <article class="guide-more-item">
      <div class="guide-more-head">
        <span class="event-badge">${esc(event.badge)}</span>
        <strong>${esc(event.title)}</strong>
      </div>
      <p>${esc(event.period)}</p>
      <p>${esc(event.detail)}</p>
    </article>`;

  /** 有 art 的右边放人物，没有的印四道短杠和斜纹。 */
  const slidePicture = ({ art }) => (art
    ? `<span class="guide-slide-cast" aria-hidden="true">${castPicture(art)}</span><i class="guide-slide-stripe" aria-hidden="true"></i>`
    : `<span class="guide-slide-print" aria-hidden="true"><svg viewBox="0 0 100 100"><path d="M8 8l24 24M92 8L68 32M8 92l24-24M92 92L68 68" stroke="currentColor" stroke-width="7"/></svg></span>`);

  const slideHtml = (slide, index) => `
    <article class="guide-slide${slide.dark ? ' is-dark' : ''}" style="--coat:${esc(slide.coat)}">
      ${slidePicture(slide)}
      <div class="guide-slide-copy">
        <span class="guide-slide-badge">${esc(slide.badge)}</span>
        <h2>${esc(slide.title)}</h2>
        <p>${esc(slide.desc)}</p>
        <button class="btn primary guide-slide-btn" type="button" data-slide-index="${index}">${esc(slide.cta)}</button>
      </div>
    </article>`;

  function showSlide(index) {
    const count = GUIDE_SLIDES.length;
    at = ((index % count) + count) % count;
    refs.track.style.transform = `translateX(-${at * 100}%)`;
    refs.counter.textContent = `${at + 1} / ${count}`;
    refs.carousel.classList.toggle('is-dark', Boolean(GUIDE_SLIDES[at].dark));
    refs.carousel.classList.toggle('has-cast', Boolean(GUIDE_SLIDES[at].art));
    [...refs.dots.children].forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === at));
  }

  /** 内容是写死的，只画一次，回到首页时图片不闪。 */
  function render() {
    if (!refs.track.childElementCount) {
      refs.track.innerHTML = GUIDE_SLIDES.map(slideHtml).join('');
      refs.dots.innerHTML = '<span class="guide-dot" aria-hidden="true"></span>'.repeat(GUIDE_SLIDES.length);
      refs.notices.innerHTML = GUIDE_NOTICES.map((notice, index) => `
        <button class="notice-row" type="button" data-notice-index="${index}">
          <span class="notice-tag kind-${kindClass(notice.kind)}">${esc(notice.kind)}</span>
          <span class="notice-title">${esc(notice.title)}</span>
          <span class="notice-date">${esc(notice.date)}</span>
        </button>`).join('');
      refs.events.innerHTML = GUIDE_EVENTS.map((event, index) => `
        <button class="event-card" type="button" data-event-index="${index}">
          <span class="event-badge">${esc(event.badge)}</span>
          <strong>${esc(event.title)}</strong>
          <span>${esc(event.period)}</span>
        </button>`).join('');
    }
    showSlide(at);
  }

  /** 松手：拖得够远就翻一页，否则弹回原位。 */
  function endDrag(cancelled, event) {
    if (!drag || (event && drag.id !== event.pointerId)) return;
    const { active: moved, dx, width } = drag;
    drag = null;
    refs.carousel.classList.remove('dragging');
    let target = at;
    if (!cancelled && moved) {
      if (Math.abs(dx) >= Math.max(42, width * 0.14)) target = at + (dx < 0 ? 1 : -1);
      holdUntil = Date.now() + 6500;
    }
    showSlide(target);
  }

  refs.viewport.addEventListener('pointerdown', (event) => {
    if (!active() || drag) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest('button, a')) return;
    drag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      width: refs.viewport.getBoundingClientRect().width,
      active: false,
    };
  });
  window.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.active) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
        endDrag(true, event);
        return;
      }
      if (Math.abs(dx) < 6) return;
      drag.active = true;
      refs.carousel.classList.add('dragging');
    }
    drag.dx = dx;
    refs.track.style.transform = `translateX(calc(-${at * 100}% + ${dx}px))`;
    if (event.cancelable) event.preventDefault();
  }, { passive: false });
  window.addEventListener('pointerup', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    drag.dx = event.clientX - drag.startX;
    endDrag(false, event);
  });
  window.addEventListener('pointercancel', (event) => endDrag(true, event));
  window.addEventListener('blur', () => endDrag(true));

  refs.track.addEventListener('click', (event) => {
    const slide = GUIDE_SLIDES[Number(event.target.closest('[data-slide-index]')?.dataset.slideIndex)];
    if (!slide) return;
    if (slide.action) openView(slide.action);
    else if (slide.notice) openNotice(slide.notice);
    else openInfo(slide.title, slide.detail || slide.desc);
  });
  refs.notices.addEventListener('click', (event) => {
    const notice = GUIDE_NOTICES[Number(event.target.closest('[data-notice-index]')?.dataset.noticeIndex)];
    if (notice) openNotice(notice);
  });
  refs.events.addEventListener('click', (event) => {
    const item = GUIDE_EVENTS[Number(event.target.closest('[data-event-index]')?.dataset.eventIndex)];
    if (item?.action === 'welfare') openWelfare();
    else if (item) openInfo(item.title, `${item.period}\n${item.detail}`);
  });
  $('#noticeMore').addEventListener('click', () => openMore('系统公告', GUIDE_NOTICES.map(noticeItem)));
  $('#eventMore').addEventListener('click', () => openMore('活动', GUIDE_EVENTS.map(eventItem)));

  window.setInterval(() => {
    if (!active() || drag || Date.now() < holdUntil) return;
    if (!refs.modal.classList.contains('hidden')) return;
    showSlide(at + 1);
  }, AUTO_MS);

  return {
    render,
    /** 重新登录后从第一张开始。 */
    reset() {
      at = 0;
    },
  };
}
