// 解压 deflate。新浏览器自带；iOS 16.3 以前没有，用下面这份小的。
const LENGTH_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LENGTH_BITS = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const FAR_BASE = [
  1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
];
const CODE_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

/** 由各符号的码长建表：每种长度有几个，符号按码的先后排好。 */
function table(lengths) {
  const counts = new Uint16Array(16);
  for (const length of lengths) counts[length] += 1;
  counts[0] = 0;
  const starts = new Uint16Array(16);
  for (let i = 1; i < 16; i += 1) starts[i] = starts[i - 1] + counts[i - 1];
  const symbols = new Uint16Array(lengths.length);
  lengths.forEach((length, symbol) => {
    if (length) symbols[starts[length]++] = symbol;
  });
  return { counts, symbols };
}

const FIXED = [
  table(Array.from({ length: 288 }, (_, i) => (i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8))),
  table(new Array(30).fill(5)),
];

export function inflateHere(input) {
  let out = new Uint8Array(input.length * 6);
  let size = 0;
  let at = 0;
  let hold = 0;
  let held = 0;

  const bits = (count) => {
    while (held < count) {
      hold |= input[at++] << held;
      held += 8;
    }
    const value = hold & (1 << count) - 1;
    hold >>>= count;
    held -= count;
    return value;
  };
  const symbol = ({ counts, symbols }) => {
    let code = 0;
    let first = 0;
    let index = 0;
    for (let length = 1; length < 16; length += 1) {
      code |= bits(1);
      const count = counts[length];
      if (code - count < first) return symbols[index + code - first];
      index += count;
      first = first + count << 1;
      code <<= 1;
    }
    throw new Error('小人素材坏了');
  };
  const room = (more) => {
    if (size + more <= out.length) return;
    const wider = new Uint8Array((size + more) * 2);
    wider.set(out);
    out = wider;
  };
  const readTables = () => {
    const [literals, fars, codes] = [bits(5) + 257, bits(5) + 1, bits(4) + 4];
    const lengths = new Array(19).fill(0);
    for (let i = 0; i < codes; i += 1) lengths[CODE_ORDER[i]] = bits(3);
    const code = table(lengths);
    const all = [];
    while (all.length < literals + fars) {
      const one = symbol(code);
      if (one < 16) all.push(one);
      else {
        const value = one === 16 ? all.at(-1) : 0;
        const repeat = one === 16 ? 3 + bits(2) : one === 17 ? 3 + bits(3) : 11 + bits(7);
        for (let i = 0; i < repeat; i += 1) all.push(value);
      }
    }
    return [table(all.slice(0, literals)), table(all.slice(literals))];
  };

  for (let last = 0; !last;) {
    last = bits(1);
    const type = bits(2);
    if (!type) {
      hold = 0;
      held = 0;
      const length = input[at] | input[at + 1] << 8;
      room(length);
      out.set(input.subarray(at + 4, at + 4 + length), size);
      at += 4 + length;
      size += length;
      continue;
    }
    const [literal, far] = type === 1 ? FIXED : readTables();
    for (;;) {
      const one = symbol(literal);
      if (one === 256) break;
      room(258);
      if (one < 256) {
        out[size++] = one;
        continue;
      }
      const length = LENGTH_BASE[one - 257] + bits(LENGTH_BITS[one - 257]);
      const step = symbol(far);
      const back = FAR_BASE[step] + bits(Math.max(0, (step >> 1) - 1));
      for (let i = 0; i < length; i += 1, size += 1) out[size] = out[size - back];
    }
  }
  return out.subarray(0, size);
}

export async function inflate(bytes) {
  try {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  } catch {
    return inflateHere(bytes);
  }
}
