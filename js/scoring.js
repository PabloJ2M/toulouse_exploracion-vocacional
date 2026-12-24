/* ---- puntajes ---- */
function interestIn(id, k) {
  const w = S.w[id],
    x = X[id],
    v = [];
  x.sw.forEach(([d], j) => {
    if (d === k && w.sw[j] != null) v.push(w.sw[j]);
  });
  if (w.st[k] != null) v.push(w.st[k] / 4);
  if (w.it.length === 4)
    x.it.forEach(([d], j) => {
      if (d === k) v.push(w.it.includes(j) ? 1 : 0);
    });
  x.cl.forEach(([d], j) => {
    if (d === k && w.cl[j] != null) v.push(w.cl[j]);
  });
  return v.length ? avg(v) : null;
}
const played = () => Object.keys(S.w).filter((id) => K.some((k) => interestIn(id, k) != null));
const interest = (k) => {
  const a = played()
    .map((id) => interestIn(id, k))
    .filter((x) => x != null);
  return a.length ? avg(a) : 0;
};
const autoK = (k) => {
  const a = Object.values(S.w)
    .map((w) => w.tl[k])
    .filter((x) => x != null)
    .map((x) => (x - 1) / 3);
  return a.length ? avg(a) : null;
};
const ranked = () => K.slice().sort((a, b) => interest(b) - interest(a));
const famAff = (f) => {
  const p = K.map(interest),
    q = K.map((k) => f.v[k]);
  const dot = p.reduce((s, x, i) => s + x * q[i], 0),
    np = Math.hypot(...p),
    nq = Math.hypot(...q);
  return np ? dot / (np * nq) : 0;
};
const famRank = () => F.map((f, i) => ({ f, i, a: famAff(f) })).sort((x, y) => y.a - x.a);
