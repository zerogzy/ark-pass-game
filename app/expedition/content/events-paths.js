/** 一步步往里走的房间：越深越值钱，也越危险，随时能收手。写法见 content/events.js。 */
import { faceOf, listItems } from '../engine/room-kit.js';

const FLOOD = 9;
const CABINS = [
  { name: '甲板', what: ['supply', 45] },
  { name: '客舱', what: ['chip'] },
  { name: '货舱', what: ['relic'] },
  { name: '船长室', what: ['bossRelic'] },
];
const BAG = 2;

function enterCabin(k) {
  const { d } = k;
  d.found = k.roll(...CABINS[d.at].what);
  k.emit('found', { face: faceOf(d.found) });
  k.say(`${CABINS[d.at].name}里有：${listItems([d.found])[0]}。`);
}

function surface(k, text) {
  k.takeAll(k.d.bag);
  k.end(text);
}

/** 沉船：背包两格，上岸才算拿到；每下一层水涨 2 到 3 格，涨满就被冲出去。 */
const WRECK = {
  id: 'wreck',
  kind: 'path',
  name: '沉船',
  who: 'char_263_skadi',
  text: '“潮水不等人。”斯卡蒂站在倾斜的甲板上，“要下去就快。”\n背包只有两格，上岸才算你的。水涨到顶，会被冲走一件。',
  open(k) {
    Object.assign(k.d, { at: 0, water: 1, bag: [], found: null });
    enterCabin(k);
  },
  board: ({ d }) => ({
    steps: CABINS.map(({ name }) => name),
    at: d.at,
    meter: { name: '水位', value: Math.min(d.water, FLOOD), max: FLOOD },
    doors: null,
    bag: d.bag.map(faceOf),
    bag_max: BAG,
    found: d.found ? [faceOf(d.found)] : [],
  }),
  options({ d }) {
    const full = d.bag.length >= BAG;
    return [
      d.found && !full ? {
        id: 'pack',
        label: '装进背包',
        act(k) {
          d.bag.push(d.found);
          d.found = null;
          k.emit('pack');
        },
      } : null,
      d.found && full ? {
        id: 'swap',
        label: '换掉一件',
        hint: '换下来的就留在船上了',
        slots: d.bag.map((item, i) => i),
        act(k, { index }) {
          d.bag[index] = d.found;
          d.found = null;
          k.emit('pack', { index });
        },
      } : null,
      d.at < CABINS.length - 1 ? {
        id: 'down',
        label: `下到${CABINS[d.at + 1].name}`,
        hint: `水会涨 2–3 格，到 ${FLOOD} 格就满。满了生命 −8，冲走一件`,
        act(k) {
          const rise = k.int(2, 3);
          d.water += rise;
          d.at += 1;
          d.found = null;
          k.emit('water', { n: rise, value: Math.min(d.water, FLOOD) });
          if (d.water < FLOOD) {
            enterCabin(k);
            return;
          }
          k.hurt(8);
          if (d.bag.length) {
            const [lost] = d.bag.splice(k.int(0, d.bag.length - 1), 1);
            k.emit('lost', { face: faceOf(lost) });
            surface(k, `海水灌满了船舱。你被拎上岸的时候，${listItems([lost])[0]}已经不见了。`);
          } else surface(k, '海水灌满了船舱。你被拎上了岸，两手空空。');
        },
      } : null,
      { id: 'leave', label: '上岸', effects: listItems(d.bag), act: (k) => surface(k, '你爬上礁石的时候，船又往下沉了一截。') },
    ];
  },
};

/** 宝箱：地图上的宝箱节点和问号里撞上的都是它，不会当成房间随机遇到。 */
const CHEST = {
  id: 'chest',
  kind: 'chest',
  name: '宝箱',
  visit: true,
  text: '锁已经锈断了。',
  open(k) {
    k.hidden.items = [k.roll('relic'), k.chance(0.35) ? k.roll('chip') : k.roll('supply', 30)];
    k.d.opened = null;
  },
  board: ({ d }) => ({ offers: d.opened ? d.opened.map(faceOf) : null }),
  options: ({ d }) => [{
    id: 'open',
    label: '打开',
    act(k) {
      d.opened = k.hidden.items;
      k.emit('found', { faces: d.opened.map(faceOf) });
      k.takeAll(d.opened);
      k.end(`里面是${listItems(d.opened).join('和')}。`);
    },
  }],
};

export const PATH_ROOMS = [WRECK, CHEST];
