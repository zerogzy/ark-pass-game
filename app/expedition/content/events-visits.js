/**
 * 有后果的房间和它们的后续。先答应下来的事记在 run.flags 里，at 是走过多少个节点以后算到期；
 * visit 说明这是后续，不会随机遇到，到期后由 engine/visits.js 安排上门。写法见 content/events.js。
 */
import { faceOf, listItems } from '../engine/room-kit.js';
import { fightFor } from '../engine/pool.js';

const LENDER = 'char_4037_demetr';
const LOANS = [{ id: 'small', n: 100, back: 140 }, { id: 'big', n: 200, back: 290 }];
const LOAN_NODES = 8;

const LOAN = {
  id: 'loan',
  kind: 'choice',
  name: '灰色账单',
  who: LENDER,
  acts: [1, 2],
  when: (run) => !run.flags.debt,
  text: '“我们家族不做慈善。”贝洛内把两份合同推过来，笔已经替你拧开了，“但我们守信。希望你也是。”',
  options: () => [
    ...LOANS.map(({ id, n, back }) => ({
      id,
      label: `借 ${n}`,
      effects: [`补给 +${n}`],
      hint: `再走 ${LOAN_NODES} 个节点就来收，还 ${back}。还不上也有别的办法`,
      act(k) {
        k.supply(n);
        k.run.flags.debt = { n: back, at: k.run.stats.nodes + LOAN_NODES };
        k.end('他收起合同，折得很仔细。“八站之后见。”');
      },
    })),
    { id: 'leave', label: '不借', act: (k) => k.end('“明智。”他把笔帽拧了回去。') },
  ],
};

/** 实在没钱时，每欠多少补给抵 1 点生命。 */
const BLOOD = 12;

const COLLECTOR = {
  id: 'collector',
  kind: 'choice',
  name: '账单到期',
  who: LENDER,
  visit: true,
  text: ({ d }) => `贝洛内靠在门边，像是已经等了很久。“${d.owed}，一分不少。”他身后还站着几个人。`,
  open(k) {
    k.d.owed = k.run.flags.debt?.n || LOANS[0].back;
    k.d.foes = fightFor(k, 'elite');
    delete k.run.flags.debt;
  },
  board: ({ run }) => ({ offers: run.relics.map(({ id }) => faceOf({ type: 'relic', id })) }),
  options({ d, run }) {
    const short = Math.max(0, d.owed - run.supply);
    const blood = Math.ceil(short / BLOOD);
    return [
      short ? {
        id: 'part',
        label: '有多少给多少',
        effects: [`补给 −${run.supply}`, `生命 −${Math.min(blood, run.hp - 1)}`],
        act(k) {
          k.supply(-run.supply);
          k.hurt(blood);
          k.end('“剩下的，就当利息从你身上收了。”');
        },
      } : {
        id: 'pay',
        label: '还钱',
        effects: [`补给 −${d.owed}`],
        act(k) {
          k.supply(-d.owed);
          k.end('他点都没点就收下了。“合作愉快。”');
        },
      },
      run.relics.length ? {
        id: 'pawn',
        label: '拿收藏品抵',
        hint: '交出一件，两清',
        slots: run.relics.map((relic, i) => i),
        act(k, { index }) {
          const [relic] = run.relics.splice(index, 1);
          k.events.push({ type: 'relic_lose', id: relic.id });
          k.end(`他对着光看了看${listItems([{ type: 'relic', id: relic.id }])[0]}。“可以，两清。”`);
        },
      } : null,
      { id: 'fight', label: '赖账', effects: ['打赢就一笔勾销'], hint: '和强敌打一场', act: (k) => k.fight('elite', d.foes, { label: 'collector' }) },
    ].filter(Boolean);
  },
  fought(k) {
    k.end('贝洛内掸了掸袖口的灰，把合同撕成两半。“……也算一种还法。”');
  },
};

export const VISIT_ROOMS = [LOAN, COLLECTOR];
