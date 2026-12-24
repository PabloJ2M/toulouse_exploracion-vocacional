/* ---- personaje ---- */
function hairB(a) {
  const h = a.hc;
  return [
    `<path d="M70 126a50 54 0 0 1 100 0v12q-50 22-100 0z" fill="${h}"/>`,
    `<path d="M68 124a52 56 0 0 1 104 0l10 118q-62 20-124 0z" fill="${h}"/>`,
    [...Array(11)]
      .map((_, i) => {
        const t = (i / 10) * Math.PI * 1.25 - Math.PI * 1.12;
        return `<circle cx="${120 + Math.cos(t) * 48}" cy="${120 + Math.sin(t) * 50}" r="22" fill="${h}"/>`;
      })
      .join('') + `<circle cx="120" cy="118" r="50" fill="${h}"/>`,
    `<path d="M70 126a50 54 0 0 1 100 0v12q-50 22-100 0z" fill="${h}"/><circle cx="120" cy="62" r="20" fill="${h}"/><rect x="108" y="76" width="24" height="7" rx="3" fill="#EF426F"/>`,
  ][a.hair];
}
function hairF(a) {
  const h = a.hc;
  return [
    `<path d="M70 118a50 54 0 0 1 100 0q-14-26-50-20q-30 4-50 20z" fill="${h}"/>`,
    `<path d="M68 122a52 56 0 0 1 104 0l-6 2q-16-30-46-24q-30 4-46 24z" fill="${h}"/>`,
    [...Array(9)]
      .map(
        (_, i) =>
          `<circle cx="${76 + i * 11}" cy="${86 - Math.sin((i / 8) * Math.PI) * 20}" r="17" fill="${h}"/>`,
      )
      .join(''),
    `<path d="M70 118a50 54 0 0 1 100 0q-14-26-50-20q-30 4-50 20z" fill="${h}"/><circle cx="120" cy="58" r="20" fill="${h}"/>`,
  ][a.hair];
}
function avatar(view, glow) {
  const a = S.av,
    sk = a.skin,
    tc = a.tc,
    back = view === 'back',
    id = Math.random().toString(36).slice(2, 7);
  const gl =
    glow && glow.length
      ? `<defs><radialGradient id="g${id}"><stop offset="0" stop-color="${glow[0]}" stop-opacity=".7"/><stop offset=".6" stop-color="${glow[1] || glow[0]}" stop-opacity=".28"/><stop offset="1" stop-color="${glow[1] || glow[0]}" stop-opacity="0"/></radialGradient></defs><ellipse cx="120" cy="190" rx="130" ry="140" fill="url(#g${id})"/>`
      : '';
  const behind = !back
    ? a.hair === 1
      ? `<path d="M68 124a52 56 0 0 1 104 0l10 118q-62 20-124 0z" fill="${a.hc}"/>`
      : a.hair === 2
        ? `<circle cx="120" cy="112" r="64" fill="${a.hc}"/>`
        : ''
    : '';
  const torso = `<path d="M22 300q0-92 62-108h72q62 16 62 108z" fill="${tc}"/><path d="M168 194q50 18 50 106h-34z" fill="#000" opacity=".1"/>`;
  const hood =
    a.top === 1
      ? back
        ? `<path d="M80 192q40 44 80 0q4 46-40 56q-44-10-40-56z" fill="${tc}"/><path d="M80 192q40 44 80 0q4 46-40 56q-44-10-40-56z" fill="#000" opacity=".08"/>`
        : `<path d="M90 194q30 30 60 0" stroke="#0002" stroke-width="7" fill="none"/><path d="M110 214v26M130 214v26" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
      : '';
  const collar =
    a.top === 2
      ? back
        ? `<path d="M92 192h56l-6 16h-44z" fill="#fff"/>`
        : `<path d="M96 192l24 34l24-34" fill="#fff"/>`
      : '';
  const neck = `<rect x="104" y="150" width="32" height="52" rx="12" fill="${sk}"/><rect x="104" y="168" width="32" height="14" fill="#000" opacity=".07"/>`;
  const head = `<ellipse cx="120" cy="122" rx="48" ry="52" fill="${sk}"/>`,
    ears = `<ellipse cx="71" cy="128" rx="8" ry="12" fill="${sk}"/><ellipse cx="169" cy="128" rx="8" ry="12" fill="${sk}"/>`;
  let acc = '',
    top = '';
  const bp = ['#1A2E4A', '#440099'].includes(tc) ? ['#C9822F', '#E0A45A'] : ['#1A2E4A', '#2E4566'];
  if (a.acc === 1)
    acc = back
      ? `<rect x="74" y="214" width="92" height="90" rx="24" fill="${bp[0]}"/><rect x="88" y="236" width="64" height="30" rx="10" fill="${bp[1]}"/><circle cx="120" cy="226" r="4" fill="#EAB308"/>`
      : `<path d="M80 200v100M160 200v100" stroke="${bp[0]}" stroke-width="12"/>`;
  if (a.acc === 2)
    top = `<path d="M66 122a54 60 0 0 1 108 0" stroke="#1A2E4A" stroke-width="11" fill="none"/><rect x="56" y="110" width="20" height="38" rx="9" fill="#EAB308"/><rect x="164" y="110" width="20" height="38" rx="9" fill="#EAB308"/>`;
  if (a.acc === 3)
    top = back
      ? `<path d="M68 110a52 48 0 0 1 104 0z" fill="#440099"/><rect x="106" y="102" width="28" height="8" rx="4" fill="#EAB308"/>`
      : `<path d="M68 104a52 48 0 0 1 104 0z" fill="#440099"/><path d="M68 104h120q-8 14-34 12h-86z" fill="#2c0066"/>`;
  const face = back
    ? ''
    : `<ellipse cx="102" cy="128" rx="6" ry="7" fill="#1A2E4A"/><ellipse cx="138" cy="128" rx="6" ry="7" fill="#1A2E4A"/><circle cx="104" cy="125" r="2" fill="#fff"/><circle cx="140" cy="125" r="2" fill="#fff"/><path d="M92 113q10-6 18-2M130 111q8-4 18 2" stroke="#1A2E4A" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><path d="M106 150q14 11 28 0" stroke="#1A2E4A" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="90" cy="144" r="8" fill="#EF426F" opacity=".3"/><circle cx="150" cy="144" r="8" fill="#EF426F" opacity=".3"/>`;
  const shine = `<path d="M86 96q20-22 50-18" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".18"/>`;
  const p = back
    ? [gl, neck, torso, hood, collar, acc, ears, head, hairB(a), shine, top]
    : [gl, behind, neck, torso, hood, collar, acc, ears, head, face, hairF(a), shine, top];
  return `<svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMax meet">${p.join('')}</svg>`;
}
const glowNow = () =>
  played().length
    ? ranked()
        .slice(0, 2)
        .map((k) => D[k].c)
    : null;
const drawHero = () => (hero.innerHTML = avatar('back', glowNow()));
const npc = (c) =>
  `<svg class="npc" viewBox="0 0 42 42"><circle cx="21" cy="21" r="21" fill="${c}"/><circle cx="21" cy="17" r="9" fill="#F3D2B5"/><path d="M8 40q13-15 26 0" fill="#fff"/></svg>`;
