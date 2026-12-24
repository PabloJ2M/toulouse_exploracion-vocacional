/* ---- navegación con historial ---- */
const hist = [];
/** Día (0 = lunes) que se resalta en cada pantalla. */
const DAY_OF_SCREEN = {
  monday: 0,
  mondayTalk: 0,
  tuesday: 1,
  swipe: 1,
  wednesday: 2,
  walk: 2,
  stand: 2,
  thursday: 3,
  crisis: 3,
  toolbox: 3,
  friday: 4,
  lead: 4,
  leadDetail: 4,
  saturday: 5,
  finale: 5,
  clarity2: 5,
  result: 6,
};
function show(fn, push = true) {
  if (push) hist.push(fn);
  ui.innerHTML = '';
  $('#back').hidden = hist.length < 2;
  if (fn !== welcome) S.step = fn.name;
  fn();
  const d = DAY_OF_SCREEN[S.step] ?? -1;
  [...$('#days').children].forEach(
    (li, i) => (li.className = fn === welcome ? '' : i === d ? 'on' : i < d ? 'done' : ''),
  );
  if (fn !== welcome)
    Data.save({ ...S, perfil: Object.fromEntries(K.map((k) => [k, interest(k)])) });
}
const back = () => {
  const cur = hist[hist.length - 1];
  if (cur === swipe && week() && week().swi > 0) {
    week().swi--;
    week().sw.length = week().swi;
    bars();
    return show(swipe, false);
  }
  if (hist.length < 2) return;
  hist.pop();
  const t = hist[hist.length - 1];
  if (t === swipe && week() && week().swi >= experience().sw.length) {
    week().swi--;
    week().sw.length = week().swi;
    bars();
  }
  show(t, false);
};
$('#back').onclick = back;
