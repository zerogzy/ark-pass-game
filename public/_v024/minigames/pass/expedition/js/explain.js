// 战斗里点小图标出来的说明：状态、敌人的机制、炸弹、机制计数、召唤物。
import { icon } from './icons.js?v=20261230-89';
import { statusName } from './foe.js?v=20261230-89';
import { getGuide } from './store.js?v=20261230-89';
import { showTip } from './tip.js?v=20261230-89';

export function createExplain({ battle, foes, gauges }) {
  /** 不是通用状态的几个，各有各的写法；是通用状态返回 null。 */
  function special(id, foe) {
    if (id === 'aura') return battle().auras.filter(({ owner }) => !owner).map((aura) => ({ title: aura.name, text: aura.text }));
    if (id === 'passive') return [{ title: foe.state.passive.name, text: foe.state.passive.text }];
    if (id === 'bomb') return foe.state.bombs.map(({ n, left }) => ({ title: `炸弹 ${n}`, text: `再过 ${left} 回合爆炸`, icon: icon('bomb') }));
    if (id === 'lift') return [{ title: `羽翼 ${foe.state.lift.n}`, text: '攒够这么多就能把它卷上天，跳过一次行动', icon: icon('plume') }];
    return null;
  }

  return {
    async status(node) {
      const id = node.dataset.status;
      const foe = foes.get(node.closest('[data-foe]')?.dataset.foe);
      const own = special(id, foe);
      if (own) {
        showTip(node, own);
        return;
      }
      const { statuses } = await getGuide();
      const { text } = statuses.find((item) => item.id === id);
      const cap = foe ? battle().enemies.find((item) => item.uid === foe.uid).bind_cap : battle().me.bind_cap;
      showTip(node, [{ title: `${statusName(id)} ${node.dataset.n}${id === 'bind' ? ` / ${cap}` : ''}`, text, icon: icon(id) }]);
    },

    /** 点在计数或召唤物上就说明，返回点没点中。 */
    mine(target) {
      const gauge = target.closest('[data-gauge]');
      const ally = target.closest('[data-ally]');
      const aura = target.closest('[data-aura]');
      if (aura) showTip(aura, gauges.auraLines(aura.dataset.aura));
      else if (gauge) showTip(gauge, gauges.lines(gauge.dataset.gauge));
      else if (ally) showTip(ally, gauges.allyLines(ally.dataset.ally));
      return Boolean(gauge || ally || aura);
    },
  };
}
