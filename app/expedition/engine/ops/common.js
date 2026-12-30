/** 不属于哪位干员的公共机制（芯片、作战规则、整局长期效果），写法和干员机制一样，在干员之前执行，ctx.key 是空的。 */
import { FATE_MECH, RULE_MECH } from '../fates.js';
import { CHIP_MECH } from './chips.js';
import { RELIC_MECH } from './relics.js';

export const COMMON_MECHS = [RULE_MECH, FATE_MECH, CHIP_MECH, RELIC_MECH];
