// 要做哪些小人，都列在 roster.json 里：加一位就加一行，再依次跑下载和烘焙。
import fs from 'node:fs';

/** 返回 [{ id, name, kind, owner? }]，kind 是 op、token 或 enemy。 */
export function roster() {
  const { operators, tokens, enemies } = JSON.parse(fs.readFileSync(new URL('./roster.json', import.meta.url), 'utf8'));
  return [
    ...Object.entries(operators).map(([id, name]) => ({ id, name, kind: 'op' })),
    ...Object.entries(tokens).map(([id, token]) => ({ id, kind: 'token', ...token })),
    ...Object.entries(enemies).map(([id, name]) => ({ id, name, kind: 'enemy' })),
  ];
}
