function fit() {
  const p = $('#phone'),
    box = $('#wrap'),
    iw = box.clientWidth,
    ih = box.clientHeight,
    mob = iw < 700;
  p.classList.toggle('mob', mob);
  const side = iw >= 980 ? 260 : 0,
    lab = S.lab && iw > 820 ? 360 : 0;
  let w = 480,
    h = 844,
    s;
  if (mob) {
    s = Math.min(iw / 390, ih / 780);
    w = iw / s;
    h = ih / s;
  } else s = Math.min((ih - 40) / h, (iw - side - lab - 60) / w, 1.15);
  window.__s = s;
  Object.assign(p.style, {
    width: w + 'px',
    height: h + 'px',
    transform: `scale(${s})`,
    margin: `${(h * s - h) / 2}px ${(w * s - w) / 2}px`,
  });
}
const STEPS = {
  consent,
  clarity,
  creator,
  pick,
  monday,
  mondayTalk,
  tuesday,
  swipe,
  wednesday,
  walk,
  stand,
  thursday,
  crisis,
  toolbox,
  friday,
  lead,
  leadDetail,
  saturday,
  finale,
  clarity2,
  result,
};
const saved = Data.load(),
  prev = STEPS[saved?.step] ? saved.step : null,
  prevCur = saved?.cur;
Object.assign(S, saved, { lab: false });
S.id = S.id || newId();
(S.log || []).forEach((t) => logEvidence(t, true));
addEventListener('resize', () => {
  if (document.activeElement?.type !== 'text') fit();
});
fit();
bars();
show(welcome);
