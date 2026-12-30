// 战斗以外的页面上摆小人：拿牌页庆祝、宝箱旁边围着看、结算合影。同时只有一处。
import { isStill } from '../../play/shell.js?v=20261230-89';
import { boxOf, field } from './field.js?v=20261230-89';
import { UNIT } from './stage-plan.js?v=20261230-89';
import { createUnits } from './units/index.js?v=20261230-89';

let live = null;

/** 换页面之前调用，不然看不见的小人还在后台画。 */
export function clearMinis() {
  live?.destroy();
  live = null;
}

/** 高兴地蹦两下。 */
async function hop(units, unit, y) {
  const high = y - 0.16 * field.unit * 100;
  for (let i = 0; i < 2; i += 1) {
    await units.glide(unit, { y: high }, 130);
    await units.glide(unit, { y }, 130);
  }
}

/** host 是放小人的框，三位站成一排；cheer 是进场以后蹦两下。 */
export function showMinis(host, squad, { cheer = false } = {}) {
  clearMinis();
  const canvas = document.createElement('canvas');
  host.append(canvas);
  const units = createUnits(canvas);
  live = units;
  const { width, height } = boxOf(host);
  const step = width / squad.length;
  const scale = Math.min((height * 0.8) / UNIT, (step * 1.25) / UNIT);
  squad.forEach((member, index) => {
    const y = height * 0.93 - (index % 2) * height * 0.05;
    const unit = units.add(member.model || member.id, { x: step * (index + 0.5), y, scale, enter: true });
    unit.ready.then(() => {
      if (cheer && live === units && !isStill()) setTimeout(() => live === units && hop(units, unit, y), 350 + index * 140);
    });
  });
}

/** 跟着你的小虫子：来回溜达，喂了、带上了就蹦，赶走了就越走越远。 */
export function showPet(host, did) {
  clearMinis();
  const canvas = document.createElement('canvas');
  host.append(canvas);
  const units = createUnits(canvas);
  live = units;
  const { width, height } = boxOf(host);
  const y = height * 0.92;
  const unit = units.add(host.dataset.pet, { x: width * 0.5, y, scale: (height * 1.5) / UNIT, enter: true });
  const alive = () => live === units && host.isConnected;
  unit.ready.then(async () => {
    if (isStill()) return;
    if (did === 'leave' || did === 'free') {
      await units.glide(unit, { x: width * 1.2, alpha: 0 }, 2600);
      return;
    }
    if (did) await hop(units, unit, y);
    for (let side = 1; alive() && !did; side = -side) await units.glide(unit, { x: width * (0.5 + side * 0.22) }, 1900);
  });
}
