/** 把全部机制登记进引擎。用到机制表的入口（battle.js、text.js）引用它一次就行。 */
import { register } from '../mechs.js';
import { COMMON_MECHS } from './common.js';
import { MECH_LIST } from './index.js';

for (const mech of [...COMMON_MECHS, ...MECH_LIST]) register(mech);
