// Seasonal themes: when each one is suggested, and the way back. Run by test_app.py when Node is
// installed, or by hand: node tests/themes_check.js
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '../frontend/static/themes.js'), 'utf8');

let now = new Date();
function load(store) {
  const attrs = {};
  class FakeDate extends Date { constructor(...a) { super(...(a.length ? a : [now.getTime()])); } }
  const win = { matchMedia: () => ({ matches: false }) };
  vm.runInNewContext(src, { window: win, Date: FakeDate, JSON, Math, Object,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { documentElement: { setAttribute: (k, v) => { attrs[k] = v; }, getAttribute: k => attrs[k] }, addEventListener() {},
      getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } } });
  return win.Themes;
}
const at = t => { const [y, m, d] = t.split('-').map(Number); return (now = new Date(y, m - 1, d, 23, 30)); };   // late evening: local days
const ids = (T, t) => Array.from(T.suggest(at(t)), x => (x.back ? 'back:' : '') + x.id).join();

// From a week before until the last day
let T = load({});
for (const [first, last, id] of [['2027-12-18', '2027-12-25', 'christmas'], ['2028-10-24', '2028-10-31', 'halloween'],
    ['2028-10-10', '2028-10-17', 'diwali'], ['2028-02-07', '2028-02-14', 'valentine'], ['2028-06-27', '2028-07-04', 'july4'],
    ['2028-04-09', '2028-04-16', 'easter'], ['2035-03-18', '2035-03-25', 'easter'], ['2027-12-24', '2027-12-31', 'newyear'],
    ['2028-12-05', '2028-12-20', 'hanukkah'], ['2027-12-17', '2028-01-01', 'hanukkah'], ['2027-01-30', '2027-02-06', 'lunar'], ['2027-03-02', '2027-03-09', 'eid'],
    ['2027-09-11', '2027-10-03', 'oktoberfest'], ['2028-09-09', '2028-10-03', 'oktoberfest'], ['2029-09-15', '2029-10-07', 'oktoberfest']]) {
  for (const t of [first, last]) assert(ids(T, t).split(',').includes(id), id + ' ' + t);
  const before = at(first), after = at(last); before.setDate(before.getDate() - 1); after.setDate(after.getDate() + 1);
  for (const d of [before, after]) assert(!T.suggest(d).some(x => x.id === id), id + ' ' + d);
}
assert.strictEqual(ids(T, '2027-03-16'), 'stpatrick,holi');               // both near: the earlier one first
assert.strictEqual(ids(T, '2026-12-28'), 'newyear');
assert.strictEqual(ids(T, '2027-12-25'), 'christmas,newyear,hanukkah');     // the one ending first comes first
assert.strictEqual(ids(T, '2027-06-01'), '');

// Picked in its season: quiet while it's on, the way back from two days after
let store = {}; T = load(store);
at('2027-10-01'); T.apply('matrix');
at('2027-12-20'); T.apply('christmas');
assert.strictEqual(ids(T, '2027-12-25'), ''); assert.strictEqual(ids(T, '2027-12-26'), 'newyear,hanukkah');
assert.strictEqual(ids(T, '2027-12-27'), 'back:matrix,newyear,hanukkah');    // the way back comes first
T = load(store); assert.strictEqual(ids(T, '2028-01-05'), 'back:matrix');  // survives a restart
T.apply(null, 'light'); assert.strictEqual(ids(T, '2028-01-05'), 'back:matrix');   // light/dark is not a theme change
T.apply('matrix'); assert.strictEqual(ids(T, '2028-01-05'), '');

// From one seasonal theme to the next: back to the everyday one
at('2027-03-15'); T.apply('stpatrick'); at('2027-03-18'); T.apply('holi');
assert.strictEqual(ids(T, '2027-03-24'), 'back:matrix,easter');
// Another theme picked by hand, or a seasonal one out of season: no way back offered
T.apply('jabra'); assert.strictEqual(ids(T, '2027-03-24'), 'easter');
at('2027-07-01'); T.apply('halloween'); assert.strictEqual(ids(T, '2027-11-02'), '');
assert.strictEqual(ids(T, '2027-10-30'), '');                               // already wearing it
// Every listed date is a real one, and every seasonal theme has its season
for (let y = 2027; y <= 2035; y++) {
  const seen = new Set();
  for (let d = new Date(y, 0, 1, 12); d.getFullYear() === y; d.setDate(d.getDate() + 1)) T.season(d).forEach(e => seen.add(e.id));
  assert.deepStrictEqual([...seen].sort(), Array.from(T.list).filter(t => t.seasonal).map(t => t.id).sort(), String(y));
}
console.log('ok');
