// Reads the props of every component a file exports, from its syntax tree (no type checker, so it stays fast).
// Used by build-registry.mjs: the props tables on the docs site, in r/<name>.md and in r/<name>.json all come from here.
import fs from 'node:fs';
import ts from 'typescript';
import { uiPath } from './source.mjs';

const K = ts.SyntaxKind;
const flat = (s) => s.replace(/\s+/g, ' ').replace(/;(?= ?\})/g, '').trim();
const nameOf = (n) => (n && (ts.isStringLiteral(n) || ts.isIdentifier(n) || ts.isNumericLiteral(n)) ? n.text : n?.getText());
const doc = (node) => {
  const holder = ts.isVariableDeclaration(node) ? node.parent.parent : node;
  const last = (holder.jsDoc ?? []).at(-1);
  return last ? flat(ts.getTextOfJSDocComment(last.comment) ?? '') || undefined : undefined;
};
const isExported = (n) => !!n.modifiers?.some((m) => m.kind === K.ExportKeyword);
/** `x as const`, `(x)`, `x satisfies T` -> x */
const bare = (e) => { while (e && (ts.isAsExpression(e) || ts.isParenthesizedExpression(e) || ts.isSatisfiesExpression(e))) e = e.expression; return e; };

/** Everything declared at the top of a file, by name, and where its imports come from. */
function readScope(text, fileName) {
  const sf = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true);
  const scope = { types: new Map(), values: new Map(), imports: new Map(), exported: [], renamed: new Map() };
  const add = (name, node, exported) => { scope.values.set(name, node); if (exported) scope.exported.push(name); };
  for (const s of sf.statements) {
    if (ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s)) scope.types.set(s.name.text, s);
    else if (ts.isFunctionDeclaration(s) && s.name && (s.body || sf.isDeclarationFile)) add(s.name.text, s, isExported(s));
    else if (ts.isVariableStatement(s)) for (const d of s.declarationList.declarations) { if (ts.isIdentifier(d.name)) add(d.name.text, d, isExported(s)); }
    else if (ts.isExportDeclaration(s) && !s.moduleSpecifier && !s.isTypeOnly && s.exportClause && ts.isNamedExports(s.exportClause)) for (const e of s.exportClause.elements) {
      if (e.isTypeOnly) continue;
      scope.exported.push(e.name.text);
      if (e.propertyName) scope.renamed.set(e.name.text, e.propertyName.text);
    }
    else if (ts.isImportDeclaration(s) && s.importClause) {
      const from = s.moduleSpecifier.text;
      const c = s.importClause;
      if (c.name) scope.imports.set(c.name.text, { from, name: 'default' });
      if (c.namedBindings && ts.isNamespaceImport(c.namedBindings)) scope.imports.set(c.namedBindings.name.text, { from, name: '*' });
      else for (const e of c.namedBindings?.elements ?? []) scope.imports.set(e.name.text, { from, name: (e.propertyName ?? e.name).text });
    }
  }
  return scope;
}

const cache = new Map();
/** The scope of another befui file or of a Radix package, so props that come from there can be listed too. */
function moduleScope(from) {
  const slug = /^(?:@\/components\/ui|\.)\/([\w-]+)$/.exec(from)?.[1];
  const file = slug ? uiPath(slug) : /^@radix-ui\/[\w-]+$/.test(from) ? `node_modules/${from}/dist/index.d.mts` : undefined;
  if (!file || !fs.existsSync(file)) return;
  if (!cache.has(file)) cache.set(file, readScope(fs.readFileSync(file, 'utf8'), file));
  return cache.get(file);
}
/** Finds a type or a value by name: in this file, or in the befui file it is imported from. */
function find(kind, name, scope) {
  const local = scope.renamed.get(name) ?? name;
  if (scope[kind].has(local)) return { node: scope[kind].get(local), scope };
  const [root, member] = name.split('.');
  const imp = scope.imports.get(root);
  const other = imp && moduleScope(imp.from);
  return other && find(kind, member ?? imp.name, other);
}

/** The names listed by a const object or array, for `keyof typeof x` and `(typeof x)[number]`. */
function constKeys(name, scope) {
  const init = bare(find('values', name, scope)?.node.initializer);
  if (init && ts.isObjectLiteralExpression(init)) return init.properties.map((p) => p.name && nameOf(p.name)).filter(Boolean);
}
function constItems(name, scope) {
  const node = find('values', name, scope)?.node;
  const init = bare(node?.initializer);
  if (init && ts.isArrayLiteralExpression(init) && init.elements.every((e) => ts.isStringLiteral(e))) return init.elements.map((e) => e.text);
  const listed = node?.type && ts.isTypeOperatorNode(node.type) ? node.type.type : undefined; // a .d.ts writes the array as a type
  if (listed && ts.isTupleTypeNode(listed)) return listed.elements.map((e) => e.literal?.text).filter(Boolean);
}
const union = (keys) => keys.map((k) => `'${k}'`).join(' | ');
const outside = (node) => node.getSourceFile().isDeclarationFile;
const written = (node, scope) => flat(node.getText())
  .replace(/keyof typeof (\w+)/g, (all, n) => { const k = constKeys(n, scope); return k?.length && k.length < 30 ? union(k) : all; })
  .replace(/\(?typeof (\w+)\)?\[number\]/g, (all, n) => { const k = constItems(n, scope); return k?.length && k.length < 30 ? union(k) : all; });
/** `tone?: Tone` reads better as its values, so a name for a short list of values is replaced by the list. */
function values(node, scope) {
  if (ts.isIndexedAccessTypeNode(node) && ts.isLiteralTypeNode(node.indexType)) return collect(node.objectType, scope).props.get(node.indexType.literal.text)?.type; // FocusScopeProps['trapped']
  const hit = ts.isTypeReferenceNode(node) && !node.typeArguments && find('types', node.typeName.getText(), scope);
  if (!hit || !ts.isTypeAliasDeclaration(hit.node)) return;
  const text = values(hit.node.type, hit.scope) ?? written(hit.node.type, hit.scope);
  if (/^(['"\d]|(boolean|string|number)\b)/.test(text.replace(/^\| ?/, '')) && text.length < 240) return text.replace(/^\| ?/, '');
}
/** The text of a type, on one line, with lists of allowed values written out. */
const typeText = (node, scope) => values(node, scope) ?? written(node, scope);

/** The props of `typeof X`: listed when X is ours or Radix's, named when it is a DOM element or anything else. */
function propsOf(name, scope, seen = new Set()) {
  if (/^Primitive\.\w+$/.test(name)) return { props: new Map(), extends: [`<${name.slice(10)}> attributes`] };
  const hit = find('values', name, scope);
  const c = hit && !seen.has(hit.node) && component(hit.node, hit.scope);
  if (c) {
    const next = new Set(seen).add(hit.node);
    return c.outside ? propsOf(c.outside, hit.scope, next) : withDefaults(collect(c.type, hit.scope, next), c.fn);
  }
  const [root, ...rest] = name.split('.');
  const from = scope.imports.get(root)?.from;
  return { props: new Map(), extends: [`${rest.join('.') || root} props${from ? ` from ${from}` : ''}`] };
}
const withDefaults = (set, fn) => { const def = defaults(fn); for (const p of set.props.values()) if (def[p.name]) set.props.set(p.name, { ...p, default: def[p.name] }); return set; };

const merge = (a, b) => { for (const [k, v] of b.props) a.props.set(k, v); for (const e of b.extends) if (!a.extends.includes(e)) a.extends.push(e); return a; };
const blank = () => ({ props: new Map(), extends: [] });

/** The variants of a cva() call as props with their allowed values and defaults. */
function cvaProps(name, scope) {
  const hit = find('values', name, scope);
  const call = bare(hit?.node.initializer);
  if (!call || !ts.isCallExpression(call)) return;
  const config = call.arguments[1];
  const get = (key) => bare(config?.properties?.find((p) => p.name && nameOf(p.name) === key)?.initializer);
  const defaults = Object.fromEntries((get('defaultVariants')?.properties ?? []).map((p) => [nameOf(p.name), flat(p.initializer.getText())]));
  const out = blank();
  for (const v of get('variants')?.properties ?? []) {
    const values = bare(v.initializer)?.properties?.map((p) => nameOf(p.name)) ?? [];
    const type = values.length && values.every((x) => x === 'true' || x === 'false') ? 'boolean' : union(values);
    out.props.set(nameOf(v.name), { name: nameOf(v.name), type, optional: true, default: defaults[nameOf(v.name)] });
  }
  return out;
}

/** The props a type stands for. What cannot be listed (DOM attributes, Radix props) is named in `extends`. */
function collect(node, scope, seen = new Set()) {
  const out = blank();
  if (!node) return out;
  if (ts.isParenthesizedTypeNode(node)) return collect(node.type, scope, seen);
  if (ts.isTypeLiteralNode(node) || ts.isInterfaceDeclaration(node)) {
    for (const h of node.heritageClauses ?? []) for (const t of h.types) merge(out, reference(t.expression.getText(), t.typeArguments, t, scope, seen));
    for (const m of node.members) {
      if (!m.name || nameOf(m.name).startsWith('__') || !(ts.isPropertySignature(m) || ts.isMethodSignature(m))) continue;
      const name = nameOf(m.name);
      const type = ts.isMethodSignature(m) ? flat(`(${m.parameters.map((p) => p.getText()).join(', ')}) => ${m.type?.getText() ?? 'void'}`) : m.type ? typeText(m.type, scope) : 'any';
      out.props.set(name, { name, type, optional: !!m.questionToken, doc: doc(m), node: m, scope });
    }
    return out;
  }
  if (ts.isTypeAliasDeclaration(node)) return collect(node.type, scope, seen);
  if (ts.isIntersectionTypeNode(node)) { for (const t of node.types) merge(out, collect(t, scope, seen)); return out; }
  if (ts.isUnionTypeNode(node)) {
    const parts = node.types.map((t) => collect(t, scope, seen));
    for (const p of parts) for (const [name, v] of p.props) {
      const all = parts.map((x) => x.props.get(name));
      const types = [...new Set(all.flatMap((x) => (x ? [x.type] : [])))].filter((t) => !/^(undefined|never)$/.test(t));
      out.props.set(name, { ...v, type: types.join(' | ') || v.type, optional: all.some((x) => !x || x.optional) });
    }
    for (const p of parts) for (const e of p.extends) if (!out.extends.includes(e)) out.extends.push(e);
    return out;
  }
  if (ts.isTypeReferenceNode(node)) return reference(node.typeName.getText(), node.typeArguments, node, scope, seen);
  out.extends.push(typeText(node, scope));
  return out;
}

/** DOM types whose tag is not in their name. */
const TAGS = { HTMLAnchorElement: 'a', HTMLParagraphElement: 'p', HTMLHeadingElement: 'h2', HTMLTableRowElement: 'tr', HTMLTableSectionElement: 'tbody', HTMLTableCaptionElement: 'caption', HTMLUListElement: 'ul', HTMLOListElement: 'ol', HTMLLIElement: 'li' };

function reference(name, args, node, scope, seen) {
  const short = name.replace(/^React\./, '');
  const out = blank();
  if (short === 'VariantProps' && args?.[0] && ts.isTypeQueryNode(args[0])) return cvaProps(args[0].exprName.getText(), scope) ?? out;
  if (/^(Partial|Required|Readonly|NonNullable|PropsWithChildren)$/.test(short)) {
    const inner = collect(args[0], scope, seen);
    if (short === 'Partial' || short === 'Required') for (const [k, p] of inner.props) inner.props.set(k, { ...p, optional: short === 'Partial' });
    if (short === 'PropsWithChildren') inner.props.set('children', { name: 'children', type: 'React.ReactNode', optional: true });
    return inner;
  }
  if (short === 'Omit' || short === 'Pick') {
    const inner = collect(args[0], scope, seen);
    const keys = new Set([...args[1].getText().matchAll(/'([^']+)'/g)].map((m) => m[1]));
    if (!keys.size) return inner; // keys taken from another type: list everything rather than guess
    for (const k of [...inner.props.keys()]) if (keys.has(k) === (short === 'Omit')) inner.props.delete(k);
    if (outside(node)) return inner; // what Radix takes out of its own props says nothing about ours
    const what = [...keys].join(', ');
    inner.extends = inner.extends.map((e) => (short === 'Omit' ? `${e} without ${what}` : `${e}: only ${what}`));
    return inner;
  }
  if (/^Component(Props|PropsWithRef|PropsWithoutRef)$/.test(short) && args?.[0]) {
    const x = args[0];
    return ts.isLiteralTypeNode(x) ? { props: new Map(), extends: [`<${x.literal.text}> attributes`] } : propsOf(ts.isTypeQueryNode(x) ? x.exprName.getText() : x.getText(), scope, seen);
  }
  if (/^(RefAttributes|ScopedProps)$/.test(short)) return out;
  const hit = find('types', name, scope);
  if (hit && !seen.has(hit.node)) return collect(hit.node, hit.scope, new Set(seen).add(hit.node));
  const element = /^(?:\w+)?HTMLAttributes$/.test(short) && args?.[0]?.getText();
  if (element === 'HTMLElement') out.extends.push('HTML attributes');
  else if (element) out.extends.push(`<${/^T[hd]/.test(short) ? short.slice(0, 2).toLowerCase() : TAGS[element] ?? element.replace(/^HTML|Element$/g, '').toLowerCase()}> attributes`);
  else if (!hit) out.extends.push(typeText(node, scope));
  return out;
}

/** Unwraps memo(), forwardRef() and aliases to the function itself, and the type its props are given as. */
function component(node, scope, depth = 0) {
  if (!node || depth > 5) return;
  if (ts.isFunctionDeclaration(node)) return { fn: node, type: node.parameters[0]?.type };
  if (ts.isVariableDeclaration(node)) {
    const typed = node.type && ts.isTypeReferenceNode(node.type) ? node.type.typeArguments?.[0] : undefined;
    if (!node.initializer) return typed && { type: typed };
    const c = component(bare(node.initializer), scope, depth + 1);
    return c && { ...c, type: c.type ?? typed };
  }
  if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) return { fn: node, type: node.parameters[0]?.type };
  if (ts.isCallExpression(node)) {
    const called = node.expression.getText().replace(/^React\./, '');
    if (called === 'forwardRef' || called === 'memo') {
      const c = component(bare(node.arguments[0]), scope, depth + 1);
      const given = called === 'forwardRef' ? node.typeArguments?.[1] : undefined;
      return c && { ...c, type: given ?? c.type };
    }
    if (called === 'Object.assign') return component(bare(node.arguments[0]), scope, depth + 1);
    return;
  }
  if (ts.isIdentifier(node)) { const hit = scope.values.get(node.text); return hit && component(hit, scope, depth + 1); }
  if (ts.isPropertyAccessExpression(node)) return { outside: node.getText() }; // Dialog = DialogPrimitive.Root
}

/** Defaults written in the signature, or in a `const { a = 1 } = props` at the top of the body. */
function defaults(fn) {
  const out = {};
  const read = (pattern) => { for (const e of pattern.elements) if (e.initializer) out[nameOf(e.propertyName ?? e.name)] = flat(e.initializer.getText()); };
  const p = fn?.parameters[0]?.name;
  if (!p) return out;
  if (ts.isObjectBindingPattern(p)) read(p);
  else for (const s of fn.body?.statements ?? []) {
    if (ts.isVariableStatement(s)) for (const d of s.declarationList.declarations) if (ts.isObjectBindingPattern(d.name) && d.initializer?.getText() === p.getText()) read(d.name);
  }
  return out;
}

const SHORT = 1400;
/** The shapes the props mention (a row, a node, a column), and the shapes those mention. Anything very long is left out. */
function shapes(props, done) {
  const out = [];
  const visit = (node, scope) => {
    if (ts.isTypeReferenceNode(node) || ts.isExpressionWithTypeArguments(node)) {
      const name = (node.typeName ?? node.expression).getText();
      const hit = find('types', name, scope);
      if (hit && !done.has(hit.node) && !outside(hit.node)) {
        done.add(hit.node);
        const text = hit.node.getText().replace(/^export /, '');
        if (text.length <= SHORT) out.push({ name: hit.node.name.text, text });
        ts.forEachChild(hit.node, (c) => visit(c, hit.scope));
      }
    }
    ts.forEachChild(node, (c) => visit(c, scope));
  };
  for (const p of props) if (p.node?.type && !values(p.node.type, p.scope)) visit(p.node.type, p.scope);
  return out;
}

/** Radix props hardly anyone sets. They would be most of the table, so the entry only says they exist. */
const RARE = /^(on(PointerDownOutside|FocusOutside|InteractOutside|OpenAutoFocus|CloseAutoFocus|EntryFocus|EscapeKeyDown|PointerEnter|PointerLeave|ContentEnter|ContentLeave|ContentFocusOutside|RootContentClose)|collision\w+|avoidCollisions|hideWhenDetached|sticky|arrowPadding|updatePositionStrategy|forceMount|deferPointerDownOutside|virtualRef|\w+Ref|currentTabStopId|defaultCurrentTabStopId|onCurrentTabStopIdChange|preventScrollOnEntryFocus)$/;
const isComponent = (name) => /^[A-Z]/.test(name) && /[a-z]/.test(name);

/** One entry per exported component: `{ name, doc?, extends?, props, types? }`. A shape used by several is listed once, on the first. */
export function componentProps(text, slug = 'component') {
  const scope = readScope(text, `${slug}.tsx`);
  const done = new Set();
  const out = [];
  for (const name of scope.exported.filter(isComponent)) {
    const node = scope.values.get(name);
    const c = component(node, scope);
    if (!c) continue;
    let { props, extends: ext } = c.outside ? propsOf(c.outside, scope) : collect(c.type, scope);
    const def = defaults(c.fn);
    if (props.size > (props = new Map([...props].filter(([k, p]) => !(p.node && outside(p.node) && RARE.test(k))))).size) ext.push('the placing and dismiss props of its Radix part');
    const theirs = (p) => (p.node && outside(p.node) ? 1 : 0); // ours first, then Radix's
    const list = [...props.values()].map((p) => ({ ...p, default: def[p.name] ?? p.default, doc: theirs(p) ? p.doc?.split(/(?<=\.) /)[0] : p.doc })).sort((a, b) => theirs(a) - theirs(b));
    const types = shapes(list, done);
    const clean = list.map((p) => ({ name: p.name, type: p.type, optional: p.optional, ...(p.default && { default: p.default.length > 80 ? `${p.default.slice(0, 77)}...` : p.default }), ...(p.doc && { doc: p.doc }) }));
    out.push({ name, ...(doc(node) && { doc: doc(node) }), ...(ext.length && { extends: ext }), props: clean, ...(types.length && { types }) });
  }
  return out;
}

/** Exported functions and hooks that are not components, as signatures: formatCurrency(...), useBreakpoint(...), toast.success(...). */
export function helperSignatures(text, slug = 'component') {
  const scope = readScope(text, `${slug}.tsx`);
  const isFn = (n) => n && (ts.isFunctionDeclaration(n) || ts.isArrowFunction(n));
  const done = new Set();
  const typesOf = (fn) => { const types = shapes(fn.parameters.map((p) => ({ node: p, scope })), done); return types.length ? { types } : {}; };
  const line = (name, fn) => flat(`${name}(${fn.parameters.map((p) => p.getText()).join(', ')})${fn.type ? `: ${fn.type.getText()}` : ''}`);
  return scope.exported.filter((n) => !isComponent(n)).flatMap((name) => {
    const node = scope.values.get(name);
    const it = node && ts.isVariableDeclaration(node) ? bare(node.initializer) : node;
    const note = node && doc(node) ? { doc: doc(node) } : {};
    if (isFn(it)) return [{ name, signature: line(name, it), ...note, ...typesOf(it) }];
    if (it && ts.isObjectLiteralExpression(it)) return it.properties.filter((p) => isFn(p.initializer)).map((p) => ({ name, signature: line(`${name}.${nameOf(p.name)}`, p.initializer), ...note, ...typesOf(p.initializer) }));
    return [];
  });
}
