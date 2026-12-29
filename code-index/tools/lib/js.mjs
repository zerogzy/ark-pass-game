// JavaScript 提取器：用 acorn 解析为 AST，产出单元(unit)与交叉引用(refs)。
// 规则见 code-index/README.md「索引粒度」一节。
import * as acorn from 'acorn';
import { UnitSink, clip } from './common.mjs';
import { findServerNames } from './server-names.mjs';

const FN = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);
const HTTP_VERBS = new Set(['get', 'post', 'put', 'patch', 'delete', 'head', 'options', 'all']);
const SERVER_HOOKS = new Set([
  'addHook', 'addContentTypeParser', 'removeAllContentTypeParsers', 'setErrorHandler',
  'setNotFoundHandler', 'register', 'decorate', 'decorateRequest', 'decorateReply', 'listen', 'close',
]);
const DOM_FNS = new Set([
  'querySelector', 'querySelectorAll', 'getElementById', 'getElementsByClassName',
  'getElementsByTagName', 'closest', 'matches',
]);
const TIMER_FNS = new Set([
  'setTimeout', 'setInterval', 'requestAnimationFrame', 'clearTimeout', 'clearInterval',
  'cancelAnimationFrame', 'queueMicrotask', 'requestIdleCallback',
]);
const SQL_RE = /^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|PRAGMA|BEGIN|COMMIT|ROLLBACK|REPLACE|WITH|VACUUM|ANALYZE)\b/;
const SQL_TABLE_RE = /\b(?:FROM|JOIN|INTO|UPDATE|TABLE(?:\s+IF\s+(?:NOT\s+)?EXISTS)?)\s+([A-Za-z_]\w*)/gi;
const SQL_KEYWORDS = new Set(['select', 'set', 'where', 'values', 'if', 'not', 'exists', 'or', 'and']);
export const FILE_REF_RE = /\.(json|js|mjs|cjs|css|html?|png|jpe?g|webp|gif|svg|sql|csv|txt|sqlite|zip|py|webmanifest|sh|conf|service|md|env)(\?[^\s'"`]*)?$/i;

function parse(text) {
  const comments = [];
  const base = {
    ecmaVersion: 'latest',
    locations: true,
    allowHashBang: true,
    allowAwaitOutsideFunction: true,
    allowReturnOutsideFunction: true,
    onComment: (block, value, start, end, startLoc, endLoc) => {
      comments.push({ block, text: value, start, end, startLine: startLoc.line, endLine: endLoc.line });
    },
  };
  try {
    return { ast: acorn.parse(text, { ...base, sourceType: 'module' }), comments, mode: 'module' };
  } catch (moduleError) {
    comments.length = 0;
    try {
      return { ast: acorn.parse(text, { ...base, sourceType: 'script' }), comments, mode: 'script' };
    } catch (scriptError) {
      return { ast: null, comments, mode: 'error', error: String(moduleError.message || moduleError) };
    }
  }
}

export function extractJs(file, text, { lineOffset = 0 } = {}) {
  const { ast, comments, mode, error } = parse(text);
  const sink = new UnitSink(file);
  const refs = {
    imports: [], exports: [], routes: [], serverHooks: [], env: [], sql: [], errors: [],
    apiCalls: [], fetches: [], dom: [], events: [], storage: [], timers: [], dataset: [],
    globals: [], fileRefs: [], pathPatterns: [], processEvents: [],
  };
  const strings = [];
  const literalCalls = [];
  if (!ast) return { units: [], refs, strings, literalCalls, comments: [], mode, error };

  const serverNames = findServerNames(ast);
  // 「数据型 JS」：整个文件只有一条巨大的赋值语句（如 window.CARDS = [...]），不逐个采集其中的字符串。
  const bigData = ast.body.length === 1 && text.length > 50000 ? ast.body[0] : null;
  let dataLiteral = null;

  const L = (node) => node.loc.start.line + lineOffset;
  const LE = (node) => node.loc.end.line + lineOffset;
  const src = (node) => text.slice(node.start, node.end);
  const short = (node, n = 60) => clip(src(node), n);

  const strValue = (node) => {
    if (!node) return null;
    if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
    if (node.type === 'TemplateLiteral') {
      let out = '';
      node.quasis.forEach((q, i) => {
        out += q.value.cooked ?? q.value.raw;
        if (i < node.expressions.length) out += `\${${short(node.expressions[i], 40)}}`;
      });
      return out;
    }
    return null;
  };
  const argText = (node) => {
    if (!node) return '';
    const s = strValue(node);
    if (s !== null) return `'${clip(s, 70)}'`;
    if (node.type === 'Identifier') return node.name;
    if (FN.has(node.type)) return 'fn';
    return short(node, 40);
  };
  const calleeText = (callee) => {
    if (callee.type === 'Identifier') return callee.name;
    if (FN.has(callee.type)) return '(IIFE)';
    return short(callee, 60);
  };
  const callLabel = (node) => `${calleeText(node.callee)}(${node.arguments.length ? argText(node.arguments[0]) : ''})`;

  const stmtLabel = (node) => {
    let expr = node.type === 'ExpressionStatement' ? node.expression : null;
    if (expr && expr.type === 'AwaitExpression') expr = expr.argument;
    if (expr) {
      if (expr.type === 'CallExpression' || expr.type === 'NewExpression') return callLabel(expr);
      if (expr.type === 'AssignmentExpression') return `${short(expr.left, 50)} ${expr.operator}`;
      return short(expr, 60);
    }
    switch (node.type) {
      case 'IfStatement': return `if (${short(node.test, 50)})`;
      case 'TryStatement': return 'try';
      case 'ForStatement': return 'for';
      case 'ForOfStatement': return `for (… of ${short(node.right, 40)})`;
      case 'ForInStatement': return `for (… in ${short(node.right, 40)})`;
      case 'WhileStatement': return `while (${short(node.test, 40)})`;
      case 'BlockStatement': return '{ block }';
      default: return node.type;
    }
  };

  const addRef = (table, entry, node, ctx) => {
    const row = { ...entry, line: L(node), unit: ctx.unit ? ctx.unit.id : null };
    refs[table].push(row);
    return row;
  };

  const ownerCalls = (ctx, name) => {
    const owner = ctx.callOwner || ctx.unit;
    if (!owner) return;
    (owner.calls ||= []);
    if (!owner.calls.includes(name)) owner.calls.push(name);
  };

  function fnUnit(fnNode, name, ctx, { rangeNode = fnNode, kind = 'fn', extra = {} } = {}) {
    const params = fnNode.params.map((p) => src(p)).join(', ');
    const start = L(rangeNode);
    const end = LE(rangeNode);
    const parent = ctx.unit || null;
    let describe = true;
    if (kind === 'cb') {
      const span = end - start + 1;
      const coextensive = parent && parent.start === start && parent.end === end;
      describe = span >= 3 && !coextensive;
      if (coextensive) extra.via = parent.id;
    }
    const unit = sink.add({
      kind, name, start, end, parent: parent ? parent.id : null, describe,
      sig: `${fnNode.async ? 'async ' : ''}${fnNode.generator ? '*' : ''}${clip(name, 60)}(${clip(params, 100)})`,
      async: Boolean(fnNode.async) || undefined,
      exported: ctx.exported || undefined,
      // 函数体起始位置（行:列），供独立解析器逐个比对
      bodyAt: `${fnNode.body.loc.start.line + lineOffset}:${fnNode.body.loc.start.column}`,
      ...extra,
    });
    const inner = {
      unit,
      callOwner: kind === 'cb' ? (ctx.callOwner || unit) : unit,
      nameHint: null,
      exported: false,
    };
    for (const p of fnNode.params) visit(p, inner);
    visit(fnNode.body, inner);
    return unit;
  }

  function classUnit(node, name, ctx, { rangeNode = node } = {}) {
    const unit = sink.add({
      kind: 'class', name, start: L(rangeNode), end: LE(rangeNode),
      parent: ctx.unit ? ctx.unit.id : null, describe: true,
      sig: `class ${name}${node.superClass ? ` extends ${short(node.superClass, 40)}` : ''}`,
      exported: ctx.exported || undefined,
      bodyAt: `${node.body.loc.start.line + lineOffset}:${node.body.loc.start.column}`,
    });
    const inner = { unit, callOwner: unit, nameHint: null, exported: false };
    if (node.superClass) visit(node.superClass, inner);
    for (const el of node.body.body) {
      const key = el.key ? (el.computed ? `[${short(el.key, 30)}]` : (el.key.name ?? String(el.key.value))) : '';
      if (el.type === 'MethodDefinition') {
        const prefix = `${el.static ? 'static ' : ''}${el.kind === 'get' || el.kind === 'set' ? `${el.kind} ` : ''}`;
        fnUnit(el.value, `${name}.${prefix}${key}`, inner, { rangeNode: el, kind: 'method' });
      } else if (el.type === 'PropertyDefinition') {
        if (el.value && FN.has(el.value.type)) {
          fnUnit(el.value, `${name}.${key}`, inner, { rangeNode: el, kind: 'method' });
        } else {
          sink.add({ kind: 'field', name: `${name}.${key}`, start: L(el), end: LE(el), parent: unit.id, describe: false });
          if (el.value) visit(el.value, inner);
        }
      } else {
        visit(el, inner);
      }
    }
    return unit;
  }

  function initSummary(init) {
    if (!init) return { initType: 'none' };
    switch (init.type) {
      case 'ObjectExpression':
        return {
          initType: 'object',
          keys: init.properties.map((p) => (p.type === 'SpreadElement' ? `...${short(p.argument, 30)}` : (p.computed ? `[${short(p.key, 30)}]` : (p.key.name ?? String(p.key.value))))),
        };
      case 'ArrayExpression': return { initType: 'array', length: init.elements.length };
      case 'Literal': return { initType: 'literal', value: clip(String(init.raw), 80) };
      case 'TemplateLiteral': return { initType: 'template', value: clip(src(init), 80) };
      case 'NewExpression': return { initType: 'new', value: clip(src(init), 80) };
      case 'CallExpression': return { initType: 'call', value: clip(src(init), 80) };
      case 'AwaitExpression': return { initType: 'await', value: clip(src(init), 80) };
      default: return { initType: init.type, value: clip(src(init), 80) };
    }
  }

  function handleVarDecl(node, ctx, rangeNode, atModuleScope) {
    const single = node.declarations.length === 1;
    for (const d of node.declarations) {
      const range = single ? rangeNode : d;
      const name = src(d.id);
      if (d.init && FN.has(d.init.type)) {
        fnUnit(d.init, name, ctx, { rangeNode: range, extra: { decl: node.kind } });
      } else if (d.init && d.init.type === 'ClassExpression') {
        classUnit(d.init, name, ctx, { rangeNode: range });
      } else if (atModuleScope) {
        const unit = sink.add({
          kind: node.kind, name, start: L(range), end: LE(range), parent: null, describe: true,
          exported: ctx.exported || undefined, ...initSummary(d.init),
        });
        if (d.id.type !== 'Identifier') visit(d.id, { unit, callOwner: unit, nameHint: null });
        if (d.init) {
          if (d.id.type === 'ObjectPattern' && src(d.init) === 'process.env') {
            for (const p of d.id.properties) if (p.key) addRef('env', { name: p.key.name ?? String(p.key.value) }, p, { unit });
          }
          visit(d.init, { unit, callOwner: unit, nameHint: d.id.type === 'Identifier' ? name : null });
        }
      } else {
        if (d.id.type !== 'Identifier') visit(d.id, { ...ctx, nameHint: null });
        if (d.init) {
          if (d.id.type === 'ObjectPattern' && src(d.init) === 'process.env') {
            for (const p of d.id.properties) if (p.key) addRef('env', { name: p.key.name ?? String(p.key.value) }, p, ctx);
          }
          visit(d.init, { ...ctx, nameHint: d.id.type === 'Identifier' ? name : null });
        }
      }
    }
  }

  function handleTop(node, exported = false, rangeNode = node) {
    const ctx = { unit: null, callOwner: null, nameHint: null, exported };
    switch (node.type) {
      case 'ImportDeclaration': {
        const specifiers = node.specifiers.map((s) => ({
          local: s.local.name,
          imported: s.type === 'ImportDefaultSpecifier' ? 'default' : s.type === 'ImportNamespaceSpecifier' ? '*' : (s.imported.name ?? String(s.imported.value)),
        }));
        const unit = sink.add({ kind: 'import', name: String(node.source.value), start: L(node), end: LE(node), describe: false, specifiers });
        refs.imports.push({ source: String(node.source.value), specifiers, line: L(node), unit: unit.id });
        return;
      }
      case 'ExportNamedDeclaration': {
        if (node.declaration) { handleTop(node.declaration, true, node); return; }
        const names = node.specifiers.map((s) => (s.exported.name ?? String(s.exported.value)));
        const unit = sink.add({
          kind: 'export', name: `{ ${names.join(', ')} }${node.source ? ` from ${node.source.value}` : ''}`,
          start: L(node), end: LE(node), describe: false,
        });
        for (const s of node.specifiers) {
          refs.exports.push({ name: s.exported.name ?? String(s.exported.value), local: s.local.name ?? String(s.local.value), from: node.source ? String(node.source.value) : null, line: L(node), unit: unit.id });
        }
        if (node.source) refs.imports.push({ source: String(node.source.value), specifiers: [], reexport: true, line: L(node), unit: unit.id });
        return;
      }
      case 'ExportAllDeclaration': {
        const unit = sink.add({ kind: 'export', name: `* from ${node.source.value}`, start: L(node), end: LE(node), describe: false });
        refs.imports.push({ source: String(node.source.value), specifiers: [], reexport: true, line: L(node), unit: unit.id });
        return;
      }
      case 'ExportDefaultDeclaration': {
        const d = node.declaration;
        const dctx = { ...ctx, exported: true };
        if (FN.has(d.type)) fnUnit(d, d.id ? d.id.name : 'default', dctx, { rangeNode: node, extra: { exportDefault: true } });
        else if (d.type === 'ClassDeclaration' || d.type === 'ClassExpression') classUnit(d, d.id ? d.id.name : 'default', dctx, { rangeNode: node });
        else {
          const unit = sink.add({ kind: 'export', name: `default ${short(d, 50)}`, start: L(node), end: LE(node), describe: true, exported: true });
          visit(d, { unit, callOwner: unit, nameHint: 'default' });
        }
        return;
      }
      case 'FunctionDeclaration':
        fnUnit(node, node.id.name, ctx, { rangeNode });
        return;
      case 'ClassDeclaration':
        classUnit(node, node.id.name, ctx, { rangeNode });
        return;
      case 'VariableDeclaration':
        handleVarDecl(node, ctx, rangeNode, true);
        return;
      case 'EmptyStatement':
        return;
      default: {
        const unit = sink.add({ kind: 'stmt', name: stmtLabel(node), start: L(node), end: LE(node), describe: true, stmtType: node.type });
        if (node === bigData && node.type === 'ExpressionStatement' && node.expression.type === 'AssignmentExpression') {
          const expr = node.expression;
          dataLiteral = { target: short(expr.left, 60), start: expr.right.start, end: expr.right.end };
          if (expr.left.type === 'MemberExpression' && /^(window|globalThis)$/.test(src(expr.left.object))) addRef('globals', { name: short(expr.left, 60) }, node, { unit });
          unit.dataLiteral = true;
          return;
        }
        visitChildren(node, { unit, callOwner: unit, nameHint: null });
      }
    }
  }

  function visitChildren(node, ctx) {
    for (const key in node) {
      if (key === 'loc' || key === 'type' || key === 'start' || key === 'end') continue;
      const v = node[key];
      if (Array.isArray(v)) {
        for (const c of v) if (c && typeof c.type === 'string') visit(c, ctx);
      } else if (v && typeof v.type === 'string') {
        visit(v, ctx);
      }
    }
  }

  function recordString(node, value, ctx) {
    strings.push({ line: L(node), text: value });
    if (SQL_RE.test(value)) {
      const tables = [];
      let m;
      SQL_TABLE_RE.lastIndex = 0;
      while ((m = SQL_TABLE_RE.exec(value))) {
        const t = m[1];
        if (!SQL_KEYWORDS.has(t.toLowerCase()) && !tables.includes(t)) tables.push(t);
      }
      addRef('sql', { verb: value.trim().split(/\s+/)[0].toUpperCase(), tables, text: clip(value, 400) }, node, ctx);
    }
    const trimmed = value.trim();
    if (trimmed && !/\s/.test(trimmed) && FILE_REF_RE.test(trimmed) && trimmed.length < 200) {
      if (trimmed.includes('${')) addRef('pathPatterns', { pattern: trimmed }, node, ctx);
      else addRef('fileRefs', { ref: trimmed }, node, ctx);
    } else if (trimmed.includes('${') && /[\w)}]\/[\w$]/.test(trimmed) && !/\s/.test(trimmed) && trimmed.length < 200) {
      addRef('pathPatterns', { pattern: trimmed }, node, ctx);
    }
  }

  function handleCall(node, ctx) {
    const callee = node.callee;
    const isNew = node.type === 'NewExpression';
    const a0 = node.arguments[0];
    const name = callee.type === 'Identifier' ? callee.name : null;
    const prop = callee.type === 'MemberExpression' && !callee.computed && callee.property.type === 'Identifier' ? callee.property.name : null;
    const objText = callee.type === 'MemberExpression' ? short(callee.object, 60) : null;

    // 调用图（按名字，近似）
    if (name && a0 && a0.type === 'Literal' && typeof a0.value === 'string') literalCalls.push({ callee: name, arg: a0.value, line: L(node), unit: ctx.unit ? ctx.unit.id : null });
    if (name) ownerCalls(ctx, name);
    else if (prop && callee.object.type === 'Identifier') ownerCalls(ctx, `${callee.object.name}.${prop}`);
    else if (prop && callee.object.type === 'ThisExpression') ownerCalls(ctx, `this.${prop}`);

    let eventRow = null;
    if (isNew) {
      if (name && /Error$/.test(name)) {
        addRef('errors', { ctor: name, args: node.arguments.map((a) => clip(strValue(a) ?? src(a), 120)) }, node, ctx);
      }
    } else {
      const lastArg = node.arguments[node.arguments.length - 1];
      const isServer = callee.type === 'MemberExpression' && callee.object.type === 'Identifier' && serverNames.has(callee.object.name);
      if (isServer && prop && HTTP_VERBS.has(prop) && typeof strValue(a0) === 'string' && strValue(a0).startsWith('/') && lastArg && (FN.has(lastArg.type) || lastArg.type === 'Identifier') && node.arguments.length >= 2) {
        addRef('routes', { method: prop.toUpperCase(), path: strValue(a0), object: objText }, node, ctx);
      } else if (isServer && prop && SERVER_HOOKS.has(prop)) {
        addRef('serverHooks', { object: objText, method: prop, arg: a0 ? argText(a0) : '' }, node, ctx);
      }
      if (prop === 'on' && objText === 'process') addRef('processEvents', { event: a0 ? argText(a0) : '' }, node, ctx);
      if (name === 'api') addRef('apiCalls', { path: strValue(a0) ?? (a0 ? short(a0, 60) : ''), literal: strValue(a0) !== null, args: node.arguments.length }, node, ctx);
      if (name === 'fetch' || (prop === 'fetch' && /^(window|globalThis|self)$/.test(objText))) {
        addRef('fetches', { url: a0 ? (strValue(a0) ?? short(a0, 80)) : '', options: node.arguments[1] ? short(node.arguments[1], 120) : '' }, node, ctx);
      }
      if (name === '$' || name === '$$' || (prop && DOM_FNS.has(prop))) {
        const sel = strValue(a0);
        addRef('dom', { fn: name || prop, selector: sel ?? (a0 ? short(a0, 60) : ''), literal: sel !== null, on: objText }, node, ctx);
      }
      if (prop === 'addEventListener' || prop === 'removeEventListener') {
        const h = node.arguments[1];
        eventRow = addRef('events', {
          op: prop === 'addEventListener' ? 'add' : 'remove', target: objText, type: a0 ? (strValue(a0) ?? short(a0, 40)) : '',
          handler: h ? (h.type === 'Identifier' ? h.name : FN.has(h.type) ? '(inline)' : short(h, 50)) : '',
          options: node.arguments[2] ? short(node.arguments[2], 50) : undefined,
        }, node, ctx);
      }
      if (prop && /^(localStorage|sessionStorage|window\.localStorage|window\.sessionStorage)$/.test(objText)) {
        addRef('storage', { store: objText.replace('window.', ''), op: prop, key: a0 ? (strValue(a0) ?? short(a0, 50)) : '' }, node, ctx);
      }
      const timerName = name && TIMER_FNS.has(name) ? name : (prop && TIMER_FNS.has(prop) && /^(window|globalThis|self)$/.test(objText) ? prop : null);
      if (timerName) addRef('timers', { fn: timerName, delay: node.arguments[1] ? short(node.arguments[1], 40) : '' }, node, ctx);
    }

    // callee：IIFE 或链式调用
    if (FN.has(callee.type)) fnUnit(callee, '(IIFE)', ctx, { kind: 'cb' });
    else visit(callee, { ...ctx, nameHint: null });

    const label = callLabel(node);
    const fnArgs = node.arguments.filter((a) => FN.has(a.type)).length;
    node.arguments.forEach((arg, i) => {
      if (FN.has(arg.type)) {
        const cb = fnUnit(arg, `${label} callback${fnArgs > 1 ? ` #${i}` : ''}`, ctx, { kind: 'cb' });
        if (eventRow && i === 1) eventRow.handlerUnit = cb.id;
      } else {
        visit(arg, { ...ctx, nameHint: null });
      }
    });
  }

  function visit(node, ctx) {
    switch (node.type) {
      case 'FunctionDeclaration':
        fnUnit(node, node.id ? node.id.name : '(anonymous)', ctx);
        return;
      case 'FunctionExpression':
      case 'ArrowFunctionExpression':
        fnUnit(node, ctx.nameHint || (node.id && node.id.name) || '(anonymous fn)', ctx, { kind: ctx.nameHint ? 'fn' : 'cb' });
        return;
      case 'ClassDeclaration':
      case 'ClassExpression':
        classUnit(node, node.id ? node.id.name : (ctx.nameHint || '(anonymous class)'), ctx);
        return;
      case 'VariableDeclaration':
        handleVarDecl(node, ctx, node, false);
        return;
      case 'AssignmentExpression': {
        const leftText = short(node.left, 60);
        if (node.left.type === 'MemberExpression') {
          const lo = node.left.object;
          if (lo.type === 'Identifier' && (lo.name === 'window' || lo.name === 'globalThis')) {
            addRef('globals', { name: leftText }, node, ctx);
          }
          const lp = !node.left.computed && node.left.property.type === 'Identifier' ? node.left.property.name : '';
          if (/^on[a-z]+$/.test(lp)) {
            addRef('events', { op: 'assign', target: short(node.left.object, 60), type: lp.slice(2), handler: FN.has(node.right.type) ? '(inline)' : short(node.right, 50) }, node, ctx);
          }
        }
        visit(node.left, { ...ctx, nameHint: null });
        if (FN.has(node.right.type)) fnUnit(node.right, leftText, ctx, { extra: { assigned: true } });
        else visit(node.right, { ...ctx, nameHint: node.right.type === 'ObjectExpression' ? leftText : null });
        return;
      }
      case 'ObjectExpression': {
        for (const p of node.properties) {
          if (p.type === 'SpreadElement') { visit(p.argument, { ...ctx, nameHint: null }); continue; }
          const key = p.computed ? `[${short(p.key, 30)}]` : (p.key.name ?? String(p.key.value));
          if (p.computed) visit(p.key, { ...ctx, nameHint: null });
          const qual = ctx.nameHint ? `${ctx.nameHint}.${key}` : key;
          if (FN.has(p.value.type)) fnUnit(p.value, qual, ctx, { rangeNode: p, extra: { property: true } });
          else visit(p.value, { ...ctx, nameHint: p.value.type === 'ObjectExpression' ? qual : null });
        }
        return;
      }
      case 'CallExpression':
      case 'NewExpression':
        handleCall(node, ctx);
        return;
      case 'MemberExpression': {
        const text = src(node);
        const pname = !node.computed && node.property.type === 'Identifier' ? node.property.name : strValue(node.property);
        if (node.object.type === 'MemberExpression' && src(node.object) === 'process.env') {
          if (pname) addRef('env', { name: pname }, node, ctx);
          else addRef('env', { name: null, dynamic: short(node.property, 40) }, node, ctx);
        }
        if (node.object.type === 'MemberExpression' && !node.object.computed && node.object.property.name === 'dataset' && pname) {
          addRef('dataset', { key: pname, on: short(node.object.object, 40) }, node, ctx);
        }
        if (text === 'document.cookie') addRef('storage', { store: 'document.cookie', op: 'access', key: '' }, node, ctx);
        visitChildren(node, { ...ctx, nameHint: null });
        return;
      }
      case 'Literal':
        if (typeof node.value === 'string') recordString(node, node.value, ctx);
        return;
      case 'TemplateLiteral':
        recordString(node, strValue(node), ctx);
        for (const e of node.expressions) visit(e, { ...ctx, nameHint: null });
        return;
      case 'ReturnStatement':
        if (node.argument && FN.has(node.argument.type)) { fnUnit(node.argument, '(returned fn)', ctx, { kind: 'cb' }); return; }
        visitChildren(node, { ...ctx, nameHint: null });
        return;
      default:
        visitChildren(node, { ...ctx, nameHint: null });
    }
  }

  for (const node of ast.body) handleTop(node);

  // —— 注释归属：紧贴在单元上方的整行注释块并入该单元(doc/docStart)；其余模块级注释单列。
  const lineStartsWithComment = (c) => {
    let i = c.start - 1;
    while (i >= 0 && text[i] !== '\n') {
      if (text[i] !== ' ' && text[i] !== '\t' && text[i] !== '\r') return false;
      i--;
    }
    return true;
  };
  const own = comments.filter(lineStartsWithComment).map((c) => ({ ...c, startLine: c.startLine + lineOffset, endLine: c.endLine + lineOffset, used: false }));
  const byEnd = new Map(own.map((c) => [c.endLine, c]));
  const byStartLine = new Map();
  for (const u of sink.units) {
    if (!byStartLine.has(u.start)) byStartLine.set(u.start, []);
    byStartLine.get(u.start).push(u);
  }
  for (const [startLine, group] of byStartLine) {
    let cursor = startLine - 1;
    const parts = [];
    let docStart = null;
    while (byEnd.has(cursor)) {
      const c = byEnd.get(cursor);
      c.used = true;
      parts.unshift(c.text.trim());
      docStart = c.startLine;
      cursor = c.startLine - 1;
    }
    if (docStart !== null) for (const u of group) { u.docStart = docStart; u.doc = clip(parts.join(' '), 300); }
  }
  const topUnits = sink.units.filter((u) => !u.parent);
  for (const c of own) {
    if (c.used) continue;
    const inside = topUnits.some((u) => c.startLine >= u.start && c.endLine <= u.end);
    if (inside) continue;
    sink.add({ kind: 'comment', name: clip(c.text, 50), start: c.startLine, end: c.endLine, describe: false });
  }

  return { units: sink.units, refs, strings, literalCalls, comments: own.length, mode, dataLiteral };
}
