// 认出哪些变量是服务端对象，js.mjs 提取路由时用。

/** 由 Fastify()/express() 创建的模块级实例名，以及 registerXxx(app) 收到的那个；路由与服务端钩子只认这些对象。 */
export function findServerNames(ast) {
  const names = new Set();
  for (const node of ast.body) {
    const top = node.type === 'ExportNamedDeclaration' ? node.declaration : node;
    if (top?.type === 'FunctionDeclaration' && /^register[A-Z]/.test(top.id.name) && top.params[0]?.name === 'app') names.add('app');
    if (top?.type !== 'VariableDeclaration') continue;
    for (const { id, init: raw } of top.declarations) {
      const init = raw?.type === 'AwaitExpression' ? raw.argument : raw;
      if (id.type !== 'Identifier' || init?.type !== 'CallExpression') continue;
      if (init.callee.type === 'Identifier' && /^(fastify|express)$/i.test(init.callee.name)) names.add(id.name);
    }
  }
  return names;
}
