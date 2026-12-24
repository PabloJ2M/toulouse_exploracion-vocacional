const hud = (l, p) => {
  $('#lvl').textContent = l;
  $('#prog i').style.width = p + '%';
};
const say = (t) => {
  const m = X[S.cur].mentor;
  return `<div class="bubble">${npc(m[1])}<small>${m[0]}</small>${t}</div>`;
};
const nextBtn = (l, dis) =>
  `<button class="btn next" id="nx" ${dis ? 'disabled' : ''}>${l}</button>`;
const heroAt = (y) => {
  hero.style.display = '';
  hero.style.transform = `translateY(${y}px)`;
};
const week = () => S.w[S.cur],
  experience = () => X[S.cur];

const view = {
  set html(s) {
    const t = document.createElement('template');
    t.innerHTML = s;
    morph(ui, t.content);
  },
};
function morph(a, b) {
  const o = [...a.childNodes],
    n = [...b.childNodes];
  n.forEach((y, i) => {
    const x = o[i];
    if (!x) a.append(y);
    else if (x.nodeName !== y.nodeName) x.replaceWith(y);
    else if (x.nodeType === 3) {
      if (x.data !== y.data) x.data = y.data;
    } else {
      [...x.attributes].forEach((t) => y.hasAttribute(t.name) || x.removeAttribute(t.name));
      [...y.attributes].forEach(
        (t) => x.getAttribute(t.name) !== t.value && x.setAttribute(t.name, t.value),
      );
      if (x.type === 'checkbox') x.checked = y.hasAttribute('checked');
      morph(x, y);
    }
  });
  o.slice(n.length).forEach((x) => x.remove());
}
