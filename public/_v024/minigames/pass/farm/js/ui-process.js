/*
 * 加工台：正在做的一单、排队的工单、可以排产的原料。
 */
(function () {
  'use strict';

  const D = window.YYZ_DATA;
  const U = window.YYZ_UI;
  const P = D.PROCESSING || {};
  const MAX = P.maxJobs || 12;
  const UNIT = P.unitTimeMs || 4000;

  /** 品质标签：优质、精良各多少，剩下的是普通。 */
  U.quality = (fine = 0, premium = 0, total = 0, mutant = 0) => [
    premium && U.tag(`优质 ${premium}`, 'gold'),
    fine && U.tag(`精良 ${fine}`, 'blue'),
    mutant && U.tag(`变异 ${mutant}`, 'pink'),
    total - fine - premium > 0 && U.tag(`普通 ${total - fine - premium}`),
  ].filter(Boolean).join('');

  function running(job, now) {
    if (!job) return U.empty('process', '加工台空着', '从下面的原料里挑一种排产');
    const left = Math.max(0, job.doneAt - now);
    const end = (id, label) => `<span class="flow-end">${U.token(id, 'flow-art')}<b>${U.esc(D.productName(id))} ×${job.count}</b><small>${label}</small></span>`;
    return `<div class="running">
      <div class="flow">${end(job.productId, '投入')}<span class="flow-belt" aria-hidden="true"></span>${end(job.outId, '产出')}</div>
      <div class="running-line"><span class="tags">${U.quality(job.fine, job.premium, job.count)}</span><b data-process-time>剩余 ${U.fmtTime(left)}</b></div>
      ${U.bar((1 - left / Math.max(1, job.timeMs)) * 100, 'data-process-bar', 'is-foil')}
    </div>`;
  }

  const queueRow = (job, index) => `<li class="row"><i class="row-no">${String(index + 1).padStart(2, '0')}</i>${U.token(job.outId, 'row-art')}
    <span class="row-copy"><b>${U.esc(D.productName(job.outId))} ×${job.count}</b><span class="tags">${U.quality(job.fine, job.premium, job.count)}</span></span>
    <span class="row-time">${U.span(job.timeMs)}</span>
  </li>`;

  function rawRow(state, id, full) {
    const product = D.PRODUCTS[id];
    const have = state.inventory[id];
    const { fine = 0, premium = 0 } = state.quality?.[id] || {};
    const some = Math.min(have, 10);
    const buttons = [...new Set([1, some, have])].map((n) => U.btn(n === have ? `全部 ${have}` : `${n} 份`, 'process-item', { id, count: n }, { kind: n === have ? 'primary small' : 'small', disabled: full }));
    return `<li class="row is-raw">${U.token(id, 'row-art')}
      <span class="row-copy"><b>${U.esc(product.name)}<em>×${have}</em></b><small>做成${U.esc(D.productName(product.processTo))}</small><span class="tags">${U.quality(fine, premium)}</span></span>
      <span class="row-actions">${buttons.join('')}</span>
    </li>`;
  }

  U.processDesk = (state) => {
    const queue = Array.isArray(state.processQueue) ? state.processQueue : [];
    const full = queue.length >= MAX;
    const raw = Object.keys(D.PRODUCTS).filter((id) => D.PRODUCTS[id].processTo && state.inventory[id] > 0);
    const waiting = queue.slice(1);
    return U.poster({
      page: 'process', tag: `${U.span(UNIT)}一份`, title: '加工台', sub: '好料先做，品质不丢',
      stats: [['在做', queue.length ? 1 : 0], ['排队', waiting.length], ['上限', `${MAX} 单`]],
    }) + `<div class="cols is-even"><div class="stack">${U.panel({ title: '正在做', meta: queue.length ? `第 ${queue[0].id} 单` : '', body: running(queue[0], window.YYZ_NOW()) })}
      ${waiting.length ? U.panel({ title: '排队', meta: `${waiting.length} 单 · 好料靠前`, body: `<ul class="rows">${waiting.map(queueRow).join('')}</ul>` }) : ''}</div>
      ${U.panel({
        title: '原料', meta: `${raw.length} 种`, body: raw.length ? `<ul class="rows">${raw.map((id) => rawRow(state, id, full)).join('')}</ul>` : U.empty('basket', '还没有原料', '先去农场和养殖收一些回来'),
        actions: U.btn('一键排产', 'process-all', null, { kind: 'primary small', disabled: full || !raw.length }),
      })}</div>`;
  };
})();
