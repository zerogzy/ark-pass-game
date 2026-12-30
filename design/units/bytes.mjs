// 变长整数：小数字占一个字节，正负交错，方便后面再压一遍。网页里对应的读法在 expedition/js/units/model.js。
export class Bytes {
  constructor() {
    this.list = [];
  }

  /** 无符号 */
  u(value) {
    let rest = Math.round(value);
    if (!(rest >= 0)) throw new Error(`不是无符号整数：${value}`);
    while (rest > 127) {
      this.list.push(rest % 128 | 128);
      rest = Math.floor(rest / 128);
    }
    this.list.push(rest);
  }

  /** 有符号 */
  s(value) {
    const whole = Math.round(value);
    this.u(whole < 0 ? -whole * 2 - 1 : whole * 2);
  }
}

/** 几条流各自连续存放，同类的数字挨在一起压得更小。开头是每条的长度。 */
export function join(streams) {
  const head = Buffer.alloc(streams.length * 4);
  streams.forEach((stream, i) => head.writeUInt32LE(stream.list.length, i * 4));
  return Buffer.concat([head, ...streams.map((stream) => Buffer.from(stream.list))]);
}

/** 把一串采样值减成关键点，中间按直线补，误差不超过 slack。返回 [[帧, 值]…]。 */
export function thin(values, slack) {
  const keep = new Set([0, values.length - 1]);
  const stack = [[0, values.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let worst = slack;
    let at = -1;
    for (let i = a + 1; i < b; i += 1) {
      const line = values[a] + (values[b] - values[a]) * (i - a) / (b - a);
      const off = Math.abs(values[i] - line);
      if (off > worst) {
        worst = off;
        at = i;
      }
    }
    if (at < 0) continue;
    keep.add(at);
    stack.push([a, at], [at, b]);
  }
  return [...keep].sort((a, b) => a - b).map((i) => [i, values[i]]);
}
