/** 局内大事的通知口：分队任务、长期标记从这里接。引擎在作战结束、走节点等时刻调用，内容由房间那边登记。 */
const listeners = [];

export const listen = (fn) => listeners.push(fn);

/** what：battle_won、turn_done、node、deck_changed、act、event_done、chest、shop_left、card_removed。data 是这件事的数。 */
export function note(run, what, data, events) {
  for (const fn of listeners) fn(run, what, data, events);
}
