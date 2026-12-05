/* Loads the syllabus (syllabus/syl.js + data files) in Node, for tools that make static pages.
   Returns { SYL, books: { 'cls/id': book }, lessons: { 'cls/id': chapters } }. */
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = function loadSyllabus(root) {
  const el = () => new Proxy(function () {}, { get: (t, k) => k === 'style' ? {} : k === 'classList' ? { add() {}, remove() {}, toggle() {} } : (k === Symbol.toPrimitive ? () => '' : el()), set: () => true, apply: () => el() });
  const store = {};
  const ctx = { console, Math, Date, JSON, Promise, setTimeout: () => 0, clearTimeout() {}, navigator: { userAgent: 'node' },
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    location: { hash: '', search: '', href: '' }, speechSynthesis: null, addEventListener() {}, removeEventListener() {} };
  ctx.document = { createElement: el, head: el(), body: el(), querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {}, documentElement: el(), readyState: 'complete' };
  ctx.window = ctx; vm.createContext(ctx);
  const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  run('activities/kq-act.js'); run('syllabus/syl.js'); run('syllabus/learn.js');
  // learn.js keeps lessons private: catch them through SYL.lessons / SYL.course
  const lessons = {};
  const L0 = ctx.SYL.lessons, C0 = ctx.SYL.course;
  if (L0) ctx.SYL.lessons = function (o) { lessons[o.cls + '/' + o.id] = o.ch; return L0.apply(this, arguments); };
  if (C0) ctx.SYL.course = function (o) { lessons[o.cls + '/' + o.id] = o.ch; return C0.apply(this, arguments); };
  const books = {};
  for (const cls of Object.keys(ctx.SYL.SUBJECTS)) for (const s of ctx.SYL.SUBJECTS[cls]) {
    for (const f of [s.f, s.lf]) if (f) { try { run('syllabus/' + f.split('?')[0]); } catch (e) { console.error('load', f, e.message); } }
    const b = ctx.SYL.got(+cls, s.id); if (b) books[cls + '/' + s.id] = b;
  }
  return { SYL: ctx.SYL, books, lessons };
};
