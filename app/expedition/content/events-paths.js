/** 一步步往里走的房间：越深越值钱，也越危险，随时能收手。写法见 content/events.js。 */
import { faceOf, listItems } from '../engine/room-kit.js';
import { modOf } from '../engine/values.js';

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
    // 有的分队能从两件里挑一件，凑不出不重样的两件就照常打开。
    const other = modOf(k.run, 'twinChest') ? k.roll('relic') : null;
    k.hidden.other = other?.type === 'relic' && other.id !== k.hidden.items[0].id ? other : null;
    k.d.opened = null;
  },
  board: ({ d }) => ({ offers: d.opened ? d.opened.map(faceOf) : null }),
  options: ({ d }) => (d.opened ? [{
    id: 'take',
    label: '拿走这一件',
    slots: [0, 1],
    act(k, { index }) {
      const items = [d.opened[index], d.opened[2]];
      k.takeAll(items);
      k.end(`${listItems(items).join('和')}归你了。`);
    },
  }] : [{
    id: 'open',
    label: '打开',
    act(k) {
      const { items, other } = k.hidden;
      d.opened = other ? [items[0], other, items[1]] : items;
      k.emit('found', { faces: d.opened.map(faceOf) });
      if (other) {
        k.say('两件，只装得下一件。');
        return;
      }
      k.takeAll(d.opened);
      k.end(`里面是${listItems(d.opened).join('和')}。`);
    },
  }]),
};

const SOUNDS = ['水声', '钟声', '风声'];
/** 四层的好门后面是什么，坏门掉多少生命。 */
const FLOORS = [
  { what: ['supply', 40], pain: 4 },
  { what: ['chip'], pain: 5 },
  { what: ['rare'], pain: 7 },
  { what: ['relic'], pain: 9 },
];
const DOOR_TEXT = { good: '门后有东西', empty: '门后是空的', bad: '门后有埋伏' };

function openFloor(k) {
  k.d.doors = k.some([0, 1, 2], 2);
}

/** 三种声音：每种声音在这一趟里固定对应好门、空门、坏门，开过一次就知道了。 */
const LIFT = {
  id: 'lift',
  kind: 'path',
  name: '三种声音',
  who: null,
  text: '电梯只往下。每层两扇门，门缝里漏出声音：水声、钟声、风声。\n有一种后面是好东西，一种什么都没有，一种不该开。整趟都不会变。',
  open(k) {
    k.hidden.map = k.mix(['good', 'empty', 'bad']);
    Object.assign(k.d, { at: 0, known: [null, null, null], got: [] });
    openFloor(k);
  },
  board: ({ d }) => ({
    steps: FLOORS.map((floor, i) => `地下 ${i + 1} 层`),
    at: d.at,
    meter: null,
    doors: d.doors.map((sound) => ({ sound, name: SOUNDS[sound], known: d.known[sound] })),
    bag: d.got.map(faceOf),
    bag_max: null,
    found: [],
  }),
  options: ({ d }) => [
    {
      id: 'door',
      label: '推开一扇',
      effects: [`好门：${['补给', '一枚芯片', '一张难得的牌', '一件收藏品'][d.at]}`, `坏门：生命 −${FLOORS[d.at].pain}`],
      slots: [0, 1],
      act(k, { index }) {
        const sound = d.doors[index];
        const what = k.hidden.map[sound];
        const { what: loot, pain } = FLOORS[d.at];
        d.known[sound] = what;
        k.emit('door', { index, sound, result: what });
        if (what === 'good') {
          const item = loot[0] === 'relic' ? k.promised('relic') : k.roll(...loot);
          d.got.push(item);
          k.take(item);
        }
        if (what === 'bad') k.hurt(pain);
        k.say(`${SOUNDS[sound]}：${DOOR_TEXT[what]}。`);
        d.at += 1;
        if (d.at < FLOORS.length) openFloor(k);
        else {
          d.at -= 1;
          k.end('电梯到底了。灯闪了两下，换成了向上的箭头。');
        }
      },
    },
    { id: 'leave', label: '按向上键', act: (k) => k.end('门合上的时候，你好像又听见了什么。') },
  ],
};

const WARMTH = 6;
const STRETCH = ['林线', '冰河', '风口', '山脊'];
const FINDS = [['supply', 30], ['card'], ['chip'], ['supply', 45]];

function openStretch(k) {
  const { d } = k;
  d.steep = k.int(3, 5);
  d.item = k.roll(...FINDS[d.at]);
}

/** 跟着脚印：陡路伤人，缓路费体温但能捡东西。体温耗尽就倒在半路。 */
const SNOW = {
  id: 'snow',
  kind: 'path',
  name: '跟着脚印',
  who: 'char_199_yak',
  text: '一串脚印往山里去，很新，又很旧。角峰裹紧披风：“走陡坡伤膝盖，走缓坡耗体温。四段路，别冻僵在半道上。”',
  open(k) {
    Object.assign(k.d, { at: 0, warm: WARMTH, got: [] });
    openStretch(k);
  },
  board: ({ d }) => ({
    steps: STRETCH,
    at: d.at,
    meter: { name: '体温', value: Math.max(0, d.warm), max: WARMTH },
    doors: null,
    bag: d.got.map(faceOf),
    bag_max: null,
    found: d.item ? [faceOf(d.item)] : [],
  }),
  options({ d }) {
    const walk = (warmth, item) => (k) => {
      d.warm -= warmth;
      k.emit('step', { warmth: d.warm });
      if (d.warm <= 0) {
        k.hurt(10);
        k.end('你在雪里坐了下去。醒来时已经在山脚，角峰一句话也没说。');
        return;
      }
      if (item) {
        d.got.push(item);
        k.take(item);
      }
      if (d.at < STRETCH.length - 1) {
        d.at += 1;
        openStretch(k);
        return;
      }
      const pack = [k.roll('relic'), k.roll('rare')];
      d.item = null;
      k.emit('found', { faces: pack.map(faceOf) });
      k.takeAll(pack);
      k.end(`脚印停在一块石头前。人早就不在了，包还在：${listItems(pack).join('、')}。`);
    };
    return [
      { id: 'steep', label: '走陡坡', cost: { hp: d.steep }, effects: [`生命 −${d.steep}`, '体温 −1'], act: walk(1, null) },
      {
        id: 'gentle', label: '走缓坡', effects: ['体温 −2', `捡到${listItems([d.item])[0]}`], hint: d.warm <= 2 ? '体温归零会倒下，生命 −10' : '', act: walk(2, d.item),
      },
      { id: 'leave', label: '掉头下山', act: (k) => k.end('你最后看了一眼那串脚印。雪很快就把它盖住了。') },
    ];
  },
};

export const PATH_ROOMS = [WRECK, LIFT, SNOW, CHEST];
