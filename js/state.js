const S = {
  age: '',
  ok1: false,
  ok2: false,
  pre: 0,
  post: 0,
  name: '',
  av: { skin: '#C68A5E', hair: 1, hc: '#2B1B14', top: 1, tc: '#EF426F', acc: 1 },
  w: {},
  cur: null,
  lab: false,
};
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const newWeek = () => ({ sw: [], swi: 0, st: {}, it: [], cl: {}, tl: {}, fri: null, done: false });
const $ = (s) => document.querySelector(s),
  ui = $('#ui'),
  hero = $('#hero');
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const esc = (t) =>
  String(t).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const tag = (k, x) =>
  `<span class="tag" style="background:${k ? D[k].c : '#6B7A90'}">${k ? D[k].n : ''}${k && x ? ' · ' : ''}${x || ''}</span>`;
