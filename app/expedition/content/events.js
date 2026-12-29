/**
 * 际遇：一段情境，两三个有得有失的选项。
 * fx 是选了之后的效果（写法见 engine/run-effects.js），need 是能不能选的条件，pick 表示要玩家指定一张牌；
 * odds 是赌一把：按 chance 决定走 win 还是 lose。选项下面的得失由效果生成，result 是选完后的一句话。
 */
export const EVENTS = [
  { id: 'vending', name: '还亮着的售货机', text: '走廊尽头，一台售货机的灯还亮着。投币口卡了半枚硬币。', options: [
    { label: '投币', need: { supply: 25 }, fx: [{ op: 'supply', n: -25 }, { op: 'hpPct', n: 25 }], result: '罐子是温的。每人分到一口。' },
    { label: '踹一脚', odds: { chance: 0.5, win: [{ op: 'supply', n: 55 }], lose: [{ op: 'hp', n: -6 }] },
      result: '硬币哗啦啦滚了一地。', failed: '它倒下来的时候，没人来得及躲。' },
    { label: '走开', fx: [], result: '灯在身后闪了两下。' },
  ] },
  { id: 'infirmary', name: '无人的医疗站', text: '帘子后面的床铺叠得很整齐，药柜上贴着字条：“用完请登记。”', options: [
    { label: '躺一会儿', fx: [{ op: 'hpPct', n: 20 }], result: '你们在登记簿上签了名。' },
    { label: '翻药柜', fx: [{ op: 'maxHp', n: 5 }, { op: 'noise', n: 1 }], result: '药很管用，就是耳边多了点嗡嗡声。' },
  ] },
  { id: 'duelist', name: '影子的邀约', text: '墙上的影子拔出了刀，刀尖点了点地面，像在画一条线。', options: [
    { label: '跨过去', fx: [{ op: 'hp', n: -8 }, { op: 'refineRandom', n: 2 }], result: '影子收刀，行了一礼。' },
    { label: '认输', fx: [{ op: 'supply', n: -20 }], need: { supply: 20 }, result: '影子似乎有些失望。' },
    { label: '关灯', fx: [], result: '没有灯，也就没有影子。' },
  ] },
  { id: 'archive', name: '烧了一半的档案', text: '火已经熄了，纸页的边缘还在发红。有几页写着你们的名字。', options: [
    { label: '抽走一页', pick: 'remove', fx: [{ op: 'remove' }], result: '那段记录不再属于你们。' },
    { label: '细读', pick: 'refine', fx: [{ op: 'hp', n: -5 }, { op: 'refine' }], result: '指尖烫出了泡，但你看懂了。' },
  ] },
  { id: 'broadcast', name: '深夜广播', text: '喇叭里放着一首没有歌词的曲子。杂音里有人在数拍子。', options: [
    { label: '跟着哼', fx: [{ op: 'card', rare: true }, { op: 'noise', n: 1 }], result: '曲子记住了，杂音也是。' },
    { label: '调低音量', fx: [{ op: 'hpPct', n: 10 }], result: '安静了。终于。' },
  ] },
  { id: 'convoy', name: '翻倒的货车', text: '车厢裂开一道口子，里面的箱子还封着。远处有脚步声。', options: [
    { label: '搬一箱就跑', fx: [{ op: 'supply', n: 45 }], result: '箱子上印着某家物流公司的标志。' },
    { label: '全都要', fx: [{ op: 'supply', n: 100 }, { op: 'hp', n: -11 }], result: '脚步声的主人显然不太高兴。' },
  ] },
  { id: 'statue', name: '无面石像', text: '石像张着手，掌心朝上，像在等人还它什么。', options: [
    { label: '放一枚硬币', need: { supply: 60 }, fx: [{ op: 'supply', n: -60 }, { op: 'relic' }], result: '石像合拢手掌，另一只手松开了。' },
    { label: '割破手指', fx: [{ op: 'maxHp', n: -6 }, { op: 'relic' }], result: '石头喝得很慢。' },
    { label: '绕开', fx: [], result: '你总觉得它在转头。' },
  ] },
  { id: 'card_table', name: '三缺一', text: '三个戴兜帽的人围着牌桌，空出来的那把椅子擦得很干净。', options: [
    { label: '坐下来', need: { supply: 30 }, odds: { chance: 0.55, win: [{ op: 'supply', n: 70 }], lose: [{ op: 'supply', n: -30 }] },
      result: '他们付钱很爽快。', failed: '他们收钱也很爽快。' },
    { label: '换张牌', pick: 'swap', fx: [{ op: 'remove' }, { op: 'card' }], result: '“这张更适合你。”' },
    { label: '只看看', fx: [], result: '没有人抬头。' },
  ] },
  { id: 'greenhouse', name: '失控的温室', text: '藤蔓顶破了玻璃，果子熟得发亮，香气甜得让人头晕。', options: [
    { label: '摘果子', fx: [{ op: 'maxHp', n: 7 }, { op: 'hp', n: -4 }], result: '很甜，刺也很多。' },
    { label: '修剪藤蔓', pick: 'remove', fx: [{ op: 'hp', n: -6 }, { op: 'remove' }], result: '剪掉多余的，剩下的才长得好。' },
  ] },
  { id: 'mirror', name: '雪地里的镜子', text: '镜子立在雪里，照出的队伍比你们多一个人。', options: [
    { label: '伸手', pick: 'copy', fx: [{ op: 'copy' }, { op: 'hp', n: -7 }], result: '镜子里的人把手里的东西递了出来。' },
    { label: '砸碎', fx: [{ op: 'supply', n: 35 }], result: '碎片能卖个好价钱。' },
  ] },
  { id: 'oldfriend', name: '熟悉的背影', text: '前面的人走得不快，像是在等你们跟上。', options: [
    { label: '追上去', odds: { chance: 0.6, win: [{ op: 'card', rare: true }], lose: [{ op: 'hp', n: -9 }] },
      result: '“正好，拿着这个。”', failed: '那只是残响。它转过身来。' },
    { label: '喊名字', fx: [{ op: 'hpPct', n: 12 }], result: '没有回答，但脚步轻了些。' },
  ] },
  { id: 'workshop', name: '通宵的工坊', text: '炉子还热着，工作台上压着一张纸：“今晚的单子做完再睡。”', options: [
    { label: '帮忙打铁', pick: 'refine', fx: [{ op: 'refine' }, { op: 'noise', n: 1 }], result: '锤声到现在还在耳朵里响。' },
    { label: '付加急费', pick: 'refine', need: { supply: 40 }, fx: [{ op: 'supply', n: -40 }, { op: 'refine' }], result: '交货很准时。' },
    { label: '拿走图纸', fx: [{ op: 'supply', n: 30 }], result: '纸背面写着“别拿”。' },
  ] },
  { id: 'choir', name: '空教堂', text: '长椅上落满灰，唱诗台前却站得满满当当，全是没有声音的人。', options: [
    { label: '一起唱', fx: [{ op: 'removeNoise' }, { op: 'hpPct', n: 10 }], result: '杂音停了。' },
    { label: '取走圣杯', fx: [{ op: 'relic' }, { op: 'noise', n: 2 }], result: '他们一齐转过头来。' },
  ] },
  { id: 'elevator', name: '不停的电梯', text: '楼层数字一直在跳，门开了一条缝。', options: [
    { label: '挤进去', fx: [{ op: 'hp', n: -10 }, { op: 'card', rare: true }, { op: 'supply', n: 20 }], result: '门在你身后合上，差一点。' },
    { label: '走楼梯', fx: [{ op: 'maxHp', n: 3 }], result: '腿有点酸，但很踏实。' },
  ] },
];

export const EVENT_BY_ID = new Map(EVENTS.map((event) => [event.id, event]));
