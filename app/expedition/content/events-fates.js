/** 有后果的房间（下）：甩不掉的源石虫、花盆、悬赏、送信、预支，以及各自的后续。写法见 content/events-visits.js。 */
import { cardOfOwner, ownerOfCard } from '../engine/pool.js';
import { faceOf, listItems } from '../engine/room-kit.js';
import { rollRelics } from '../engine/loot.js';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const goods = (items) => ({ offers: items.map(faceOf) });

const PUP_ROOM = {
  id: 'pup',
  kind: 'choice',
  name: '甩不掉的源石虫',
  who: null,
  acts: [1, 2],
  when: (run) => !run.flags.pup && run.relics.every(({ id }) => id !== 'shell'),
  text: '一只小源石虫跟了你们三条走廊。你停它也停，你走它也走。它好像……在摇尾巴？',
  options: () => [
    {
      id: 'keep',
      label: '带上它',
      effects: ['每场开战：六成咬敌人一口（9 点），四成偷吃 8 补给'],
      hint: '走过 7 个节点后会有变化',
      act(k) {
        k.run.flags.pup = { at: k.run.stats.nodes + 7 };
        k.end('它兴奋地转了三圈，啃掉了你半根鞋带。');
      },
    },
    { id: 'feed', label: '喂饱它再走', cost: { supply: 15 }, effects: ['补给 −15', '生命 +12'], act: (k) => {
        k.heal(12);
        k.end('它蹭了蹭你的手，趴在原地睡着了。你们也歇了一会儿。');
      } },
    { id: 'leave', label: '加快脚步', act: (k) => k.end('它在后面叫了一声。你没回头。') },
  ],
};

const PUP_GROWN = {
  id: 'pup_grown',
  kind: 'choice',
  name: '它长大了',
  who: null,
  visit: true,
  text: '早上起来，背包旁边只剩一层壳。它站在晨光里，比昨天大了一圈，正回头看你。',
  open: (k) => { delete k.run.flags.pup; },
  options: () => [
    {
      id: 'free',
      label: '让它走',
      effects: ['得到「蜕下的壳」：开战时全体敌人失去 7 点生命'],
      act(k) {
        k.take({ type: 'relic', id: 'shell' });
        k.end('它把壳推到你脚边，头也不回地跑进了草丛。');
      },
    },
    {
      id: 'stay',
      label: '再陪一段',
      effects: ['它继续跟着', '生命上限 +6'],
      act(k) {
        k.maxHp(6);
        k.run.flags.pup = { at: k.run.stats.nodes + 9 };
        k.end('它钻回背包里，压得你一个趔趄。你的背好像也结实了些。');
      },
    },
  ],
};

const SEED_NODES = 12;

/** 种什么收什么：牌长出三张，补给翻倍还多。 */
const SEED = {
  id: 'planter',
  kind: 'choice',
  name: '窗台上的花盆',
  who: 'char_4119_wanqin',
  acts: [1, 2],
  when: (run) => !run.flags.seed,
  text: '“土是好土，就是没人种。”万顷拍了拍手上的泥，“埋点什么进去吧。种什么，收什么。”',
  options: () => [
    {
      id: 'card',
      label: '埋一张牌',
      effects: ['失去这张牌'],
      hint: `走过 ${SEED_NODES} 个节点后收成：三张，挑着拿`,
      pick: { text: '选一张埋下去', of: (card) => Boolean(ownerOfCard(card)) },
      act(k, { cards: [card] }) {
        k.remove(card);
        k.run.flags.seed = { at: k.run.stats.nodes + SEED_NODES, card };
        k.end('你把土压实，浇了点水。看不出任何变化。');
      },
    },
    {
      id: 'supply',
      label: '埋 60 补给',
      cost: { supply: 60 },
      effects: ['补给 −60'],
      hint: `走过 ${SEED_NODES} 个节点后收回 160`,
      act(k) {
        k.run.flags.seed = { at: k.run.stats.nodes + SEED_NODES, supply: 160 };
        k.end('“头一回见种钱的。”她还是帮你把坑挖深了些。');
      },
    },
    { id: 'leave', label: '不种', act: (k) => k.end('“不急，地又不会跑。”') },
  ],
};

const HARVEST = {
  id: 'harvest',
  kind: 'cards',
  name: '收成',
  who: 'char_4119_wanqin',
  visit: true,
  text: '那盆东西被人一路捎了过来，叶子都快顶到天花板了。“长势喜人。”万顷递给你一把剪刀。',
  open(k) {
    const { card, supply } = k.run.flags.seed || { supply: 160 };
    delete k.run.flags.seed;
    if (!card) {
      k.d.fruits = [{ type: 'supply', n: supply }];
      return;
    }
    const [chip] = k.chips(1);
    const rare = cardOfOwner(k, ownerOfCard(card), { rare: true, up: true });
    k.d.fruits = [{ ...card, up: true }, { ...card, up: true, chip }, rare].map((item) => ({ type: 'card', card: item }));
  },
  board: ({ d }) => goods(d.fruits),
  options: ({ d }) => [
    {
      id: 'take',
      label: '摘一个',
      slots: range(d.fruits.length),
      act(k, { index }) {
        const [fruit] = d.fruits.splice(index, 1);
        k.take(fruit);
        k.emit('found', { face: faceOf(fruit) });
        if (!d.fruits.length) k.end('枝条空了，她说来年还能再长。');
      },
    },
    { id: 'leave', label: '够了', act: (k) => k.end('剩下的留在枝头，给过路的人。') },
  ],
};

/** 从现在的位置往后还能走到的作战和强敌。 */
function reachable({ nodes, at }) {
  const seen = new Set();
  const queue = [...(nodes.find((node) => node.id === at)?.next || [])];
  while (queue.length) {
    const id = queue.shift();
    if (!seen.has(id)) {
      seen.add(id);
      queue.push(...nodes.find((node) => node.id === id).next);
    }
  }
  return nodes.filter((node) => seen.has(node.id) && ['battle', 'elite'].includes(node.kind));
}

const BOUNTY = {
  id: 'bounty',
  kind: 'bounty',
  name: '悬赏令',
  who: 'char_144_red',
  when: (run) => !run.flags.bounty && reachable(run.map).length > 1,
  text: '墙上钉着几张悬赏令。红盯着上面的脸看了一会儿，用爪子在你的地图上划了几道。\n挑一个。目标比平时难缠：生命多两成半，攻势 +1。',
  open(k) {
    const spots = k.some(reachable(k.run.map), 3);
    k.d.targets = spots.map(({ id, kind }) => {
      const reward = kind === 'elite' ? [k.roll('relic'), k.roll('chip')] : [k.roll('rare'), k.roll('supply', 40)];
      return { node: id, kind, reward };
    });
  },
  board: ({ d }) => ({ targets: d.targets.map(({ node, kind, reward }) => ({ node, kind, reward: reward.map(faceOf) })) }),
  options: ({ d }) => [
    {
      id: 'mark',
      label: '接下',
      effects: ['打赢后有人来送赏金'],
      hint: '只在这一层有效，不去也没有惩罚',
      slots: range(d.targets.length),
      act(k, { index }) {
        const { node, reward } = d.targets[index];
        k.run.flags.bounty = { node, reward, act: k.run.act };
        k.end('红点点头，消失在巷子口。地图上多了一个红圈。');
      },
    },
    { id: 'leave', label: '不接', act: (k) => k.end('风把悬赏令吹得哗哗响。') },
  ],
};

const BOUNTY_DONE = {
  id: 'bounty_done',
  kind: 'choice',
  name: '领赏',
  who: 'char_144_red',
  visit: true,
  text: '“你，打得不错。”红从房梁上跳下来，把一个布包塞给你，又退回了影子里。',
  open(k) {
    k.d.reward = k.run.flags.bounty?.reward || [k.roll('rare')];
    delete k.run.flags.bounty;
  },
  board: ({ d }) => goods(d.reward),
  options: ({ d }) => [{
    id: 'take',
    label: '收下',
    effects: listItems(d.reward),
    act(k) {
      k.takeAll(d.reward);
      k.end('布包上沾着一撮红色的毛。');
    },
  }],
};

const LETTER = {
  id: 'letter',
  kind: 'choice',
  name: '替人送信',
  who: 'char_198_blackd',
  acts: [1, 2],
  when: (run) => !run.flags.letter,
  text: '“顺路的话，能不能帮我捎封信？”讯使把信封按在你手里，火漆还是热的，“收信人会来找你。啊，请不要拆开。”',
  options: () => [
    {
      id: 'carry',
      label: '收好，不看',
      hint: '走过 6 个节点后，收信人会带着谢礼来',
      act(k) {
        k.run.flags.letter = { at: k.run.stats.nodes + 6, opened: false };
        k.end('你把信放进最里层的口袋。');
      },
    },
    {
      id: 'peek',
      label: '收下，悄悄拆开',
      effects: ['补给 +60'],
      hint: '收信人可能会看出来',
      act(k) {
        k.supply(60);
        k.run.flags.letter = { at: k.run.stats.nodes + 6, opened: true };
        k.end('信里夹着钱，还有一句话：“我知道你会看的，拿着吧，路上小心。”');
      },
    },
    { id: 'leave', label: '不顺路', act: (k) => k.end('“没关系，我再问问别人。”') },
  ],
};

const REPLY = {
  id: 'reply',
  kind: 'choice',
  name: '回信',
  who: 'char_172_svrash',
  visit: true,
  text: ({ d }) => (d.opened
    ? '银灰接过信封，拇指在火漆边缘停了一下。“……折痕不对。”他抬眼看你，语气很平静，“里面原来有六十。”'
    : '银灰接过信封，火漆完好。他读了很久，然后把信仔细收好。“一路上，辛苦你了。”'),
  open(k) {
    k.d.opened = Boolean(k.run.flags.letter?.opened);
    delete k.run.flags.letter;
    if (!k.d.opened) k.d.gift = k.roll('relic');
  },
  board: ({ d }) => (d.gift ? goods([d.gift]) : null),
  options: ({ d }) => (d.opened ? [
    {
      id: 'confess',
      label: '承认，把钱还上',
      cost: { supply: 60 },
      effects: ['补给 −60', '一枚芯片'],
      act(k) {
        k.take(k.roll('chip'));
        k.end('“坦诚也是一种本事。”他把另一样东西放在你手心。');
      },
    },
    { id: 'deny', label: '装作不知道', effects: ['牌组混入 1 张杂音'], act: (k) => {
        k.take({ type: 'noise', n: 1 });
        k.end('他没有再说什么。那个眼神你记了很久。');
      } },
  ] : [
    { id: 'take', label: '收下谢礼', effects: listItems([d.gift]), act: (k) => {
        k.take(d.gift);
        k.end('“喀兰贸易不会忘记守信的人。”');
      } },
  ]),
};

const ADVANCE = {
  id: 'advance',
  kind: 'cards',
  name: '预支明天',
  who: 'char_1502_crosly',
  when: (run) => !run.flags.advance,
  text: '暗处伸出一只手，手心里躺着三样东西，都是只有打倒首领才拿得到的。\n“先拿去用。账，记在下一个首领头上。”',
  open(k) {
    k.d.offers = rollRelics(k.run, 3, true).map((id) => ({ type: 'relic', id }));
  },
  board: ({ d }) => goods(d.offers),
  options: ({ d }) => [
    {
      id: 'take',
      label: '拿一件',
      hint: '下一个首领生命 +15%，攻势 +2',
      slots: range(d.offers.length),
      act(k, { index }) {
        const item = d.offers[index];
        k.take(item);
        k.run.flags.advance = { relic: item.id };
        k.end('手缩了回去。墙上多了一道刻痕。');
      },
    },
    { id: 'leave', label: '不赊账', act: (k) => k.end('“谨慎的人活得久。”声音远了。') },
  ],
};

const DUES = {
  id: 'dues',
  kind: 'choice',
  name: '明天到了',
  who: 'char_1502_crosly',
  visit: true,
  text: '“你居然真的活到了明天。”那只手又伸了出来，这次手心是空的，“还给我，或者留着。我只是好奇你会怎么选。”',
  open(k) {
    k.d.relic = k.run.flags.advance?.relic || null;
    delete k.run.flags.advance;
  },
  options({ d, run }) {
    const at = run.relics.findIndex(({ id }) => id === d.relic);
    return [
      at >= 0 ? {
        id: 'give',
        label: '还给 TA',
        effects: [`失去${listItems([{ type: 'relic', id: d.relic }])[0]}`, '生命上限 +10', '一件收藏品'],
        act(k) {
          run.relics.splice(at, 1);
          k.events.push({ type: 'relic_lose', id: d.relic });
          k.maxHp(10);
          k.take(k.promised('relic'));
          k.end('“……有意思。”TA 第一次笑出了声。');
        },
      } : null,
      { id: 'keep', label: '留着', effects: ['生命 +15'], act: (k) => {
        k.heal(15);
        k.end('“也好。明天还长。”');
      } },
    ];
  },
};

export const FATE_ROOMS = [PUP_ROOM, PUP_GROWN, SEED, HARVEST, BOUNTY, BOUNTY_DONE, LETTER, REPLY, ADVANCE, DUES];
