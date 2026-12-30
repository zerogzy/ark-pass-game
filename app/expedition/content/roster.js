/** 能上场的干员：按代号、按干员 id 取，随从也从这里取。 */
import { OPERATOR_LIST } from './ops/index.js';

export const OPERATORS = new Map(OPERATOR_LIST.map((op) => [op.code, op]));
export const OPERATOR_BY_ID = new Map(OPERATOR_LIST.map((op) => [op.id, op]));
export const SUMMONS = new Map(OPERATOR_LIST.flatMap((op) => op.summons || []).map((unit) => [unit.id, unit]));
