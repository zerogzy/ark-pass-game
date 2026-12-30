/** 不属于哪位干员的公共机制：每一场都生效，写法同干员机制。 */
import { FATE_MECH, RULE_MECH } from '../fates.js';

export const commonMechs = () => [RULE_MECH, FATE_MECH];

/** 依次执行公共机制里的同名钩子，返回有结果的那些。 */
export const commonHook = (ctx, name, ...args) => commonMechs()
  .map((mech) => mech.hooks[name]?.(ctx, ...args)).filter((result) => result !== undefined);
