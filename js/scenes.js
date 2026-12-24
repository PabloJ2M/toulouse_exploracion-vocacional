/* ---- escenas ---- */
const sky = (id, a, b) =>
  `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="420" height="880" fill="url(#${id})"/>`;
const cloud = (x, y, s, c) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${c || '#fff'}" opacity=".92"><circle cx="0" cy="10" r="16"/><circle cx="20" cy="0" r="22"/><circle cx="44" cy="10" r="16"/><rect x="0" y="10" width="44" height="16"/></g>`;
const rain = () =>
  [...Array(40)]
    .map(
      (_, i) =>
        `<path d="M${(i * 37) % 420} ${(i * 71) % 880}l-8 22" stroke="#9EC5FF" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
    )
    .join('');
const confetti = () =>
  [...Array(46)]
    .map(
      (_, i) =>
        `<rect x="${(i * 53) % 420}" y="${(i * 97) % 700}" width="8" height="14" rx="2" fill="${['#EF426F', '#EAB308', '#0EA5A0', '#6D5DF6'][i % 4]}" transform="rotate(${i * 37} ${(i * 53) % 420} ${(i * 97) % 700})"/>`,
    )
    .join('');
function sceneMercado(v) {
  const storm = v === 'storm',
    party = v === 'party';
  const bld = [
    [0, 300, 90, '#F7B7A3'],
    [86, 260, 80, '#FFD37A'],
    [300, 280, 120, '#B9A7F0'],
    [160, 320, 60, '#9EDDD6'],
  ]
    .map(
      ([x, y, w, c]) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${600 - y}" fill="${c}"/>${[...Array(4)].map((_, i) => `<rect x="${x + 12 + (i % 2) * (w / 2 - 8)}" y="${y + 20 + Math.floor(i / 2) * 44}" width="${w / 2 - 24}" height="26" rx="4" fill="#fff" opacity=".55"/>`).join('')}`,
    )
    .join('');
  $('#far').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice">${storm ? sky('s1', '#7C8DB5', '#C9D3E8') : sky('s1', '#FFD9B8', '#FFF1E2')}${storm ? '' : '<circle cx="330" cy="150" r="56" fill="#FFC94D"/><circle cx="330" cy="150" r="92" fill="#FFC94D" opacity=".2"/>'}${cloud(40, 120, 1, storm ? '#8E9BBE' : 0)}${cloud(220, 90, 0.8, storm ? '#8E9BBE' : 0)}${storm ? cloud(120, 160, 1.2, '#7684A8') : ''}${bld}</svg>`;
  const cols = ['#EF426F', '#EAB308', '#0EA5A0', '#6D5DF6'],
    fr = ['#F28A3C', '#7BC67E', '#EF426F', '#FFC94D'];
  const awn = [0, 1, 2, 3]
    .map(
      (i) =>
        `<g transform="translate(${18 + i * 98} 452)"><rect width="88" height="96" rx="8" fill="#fff" opacity=".92"/><path d="M-6 0h100l-10-30h-80z" fill="${cols[i]}"/>${[0, 1, 2, 3, 4].map((j) => `<path d="M${-6 + j * 20} 0h10l-2-30h-8z" fill="#fff" opacity=".55"/>`).join('')}${[0, 1, 2].map((j) => `<circle cx="${24 + j * 21}" cy="${70 + (j % 2) * 2}" r="10" fill="${fr[(i + j) % 4]}"/>`).join('')}</g>`,
    )
    .join('');
  $('#mid').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice"><path d="M-10 600V330q220-110 440 0v270z" fill="#F4E3CF"/><path d="M-10 330q220-110 440 0" stroke="#C98B4B" stroke-width="14" fill="none"/><rect x="128" y="300" width="164" height="40" rx="5" fill="#7A4A22" stroke="#C98B4B" stroke-width="5"/><text x="210" y="327" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="18" letter-spacing="3" fill="#FFF1D6">MERCADO</text>${awn}<rect x="-10" y="600" width="440" height="300" fill="${storm ? '#A9C4E8' : '#F0D2AE'}"/>${[...Array(7)].map((_, i) => `<path d="M210 600L${-200 + i * 135} 900" stroke="${storm ? '#8FB0DB' : '#E3BC90'}" stroke-width="3"/>`).join('')}</svg>`;
  const flags = [...Array(14)]
    .map(
      (_, i) =>
        `<path d="M${i * 32} ${226 + Math.sin((i / 13) * Math.PI) * 26}l30 0l-15 26z" fill="${['#EF426F', '#EAB308', '#0EA5A0', '#6D5DF6', '#fff'][i % 5]}"/>`,
    )
    .join('');
  const pl = `<g transform="translate(-8 690)"><rect x="10" y="40" width="44" height="50" rx="6" fill="#C9822F"/><circle cx="32" cy="30" r="26" fill="#5DBB63"/><circle cx="16" cy="14" r="16" fill="#7BC67E"/></g><g transform="translate(360 700)"><rect x="10" y="40" width="44" height="50" rx="6" fill="#C9822F"/><circle cx="32" cy="30" r="26" fill="#5DBB63"/><circle cx="48" cy="12" r="16" fill="#7BC67E"/></g>`;
  $('#near').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice"><path d="M0 226q210 52 420 0" stroke="#6b4a2b" stroke-width="2" fill="none"/>${flags}${pl}${storm ? rain() : ''}${party ? confetti() : ''}</svg>`;
}
function sceneFestival(v) {
  const dark = v === 'storm',
    party = v === 'party';
  $('#far').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice">${dark ? sky('s2', '#20163F', '#4A3A7A') : sky('s2', '#8B5CF0', '#FFB98A')}<circle cx="90" cy="230" r="60" fill="${dark ? '#E8E4F7' : '#FFD37A'}" opacity="${dark ? 0.5 : 1}"/>${cloud(220, 140, 0.9)}${cloud(10, 330, 0.6)}<path d="M0 470q100-60 210-20t210-30v140H0z" fill="#5A3AA8" opacity=".6"/></svg>`;
  const lights = [40, 100, 180, 240]
    .map(
      (x) =>
        `${dark ? '' : `<path d="M${x} 14l-30 180h60z" fill="#FFE58A" opacity=".2"/>`}<circle cx="${x}" cy="20" r="7" fill="${dark ? '#555' : '#FFE58A'}"/>`,
    )
    .join('');
  const truss = `<g transform="translate(70 330)"><rect width="280" height="14" fill="#2A1B4D"/>${[...Array(14)].map((_, i) => `<path d="M${i * 20} 0l10 14l10-14" stroke="#7c6bb0" stroke-width="2" fill="none"/>`).join('')}<rect width="12" height="200" fill="#2A1B4D"/><rect x="268" width="12" height="200" fill="#2A1B4D"/><rect x="24" y="40" width="232" height="120" rx="6" fill="#1A1033"/>${dark ? '' : '<rect x="34" y="50" width="212" height="100" rx="4" fill="url(#scr)"/>'}${lights}<rect x="-20" y="180" width="320" height="36" fill="#2A1B4D"/></g>`;
  const tents = [
    [10, 500, '#EF426F'],
    [316, 506, '#EAB308'],
  ]
    .map(
      ([x, y, c]) =>
        `<g transform="translate(${x} ${y})"><path d="M0 70l47-60 47 60z" fill="${c}"/><path d="M47 10l20 60h-40z" fill="#fff" opacity=".35"/><rect y="70" width="94" height="30" fill="${c}" opacity=".7"/></g>`,
    )
    .join('');
  $('#mid').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="scr" x1="0" x2="1"><stop offset="0" stop-color="#EF426F"/><stop offset=".5" stop-color="#982084"/><stop offset="1" stop-color="#440099"/></linearGradient></defs>${truss}${tents}<rect x="-10" y="590" width="440" height="300" fill="${dark ? '#3E6B47' : '#7BC67E'}"/><rect x="-10" y="590" width="440" height="22" fill="${dark ? '#355B3D' : '#5DBB63'}"/></svg>`;
  const crowd = [...Array(16)]
    .map((_, i) => {
      const x = i * 28 - 8 + (i % 2) * 6,
        y = 572 + (i % 3) * 10,
        c = ['#3B2A7A', '#5A3FA8', '#2A1B4D'][i % 3];
      return `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><rect x="${x - 13}" y="${y + 8}" width="26" height="40" rx="12" fill="${c}"/>`;
    })
    .join('');
  const flags = [...Array(14)]
    .map(
      (_, i) =>
        `<path d="M${i * 32} ${236 + Math.sin((i / 13) * Math.PI) * 24}l30 0l-15 26z" fill="${['#FFE58A', '#EF426F', '#fff', '#0EA5A0'][i % 4]}"/>`,
    )
    .join('');
  $('#near').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice"><path d="M0 236q210 48 420 0" stroke="#2A1B4D" stroke-width="2" fill="none"/>${flags}${crowd}${party ? confetti() : ''}</svg>`;
}
function sceneSoft() {
  $('#far').innerHTML =
    `<svg viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="so" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3EA"/><stop offset="1" stop-color="#F0E4FB"/></linearGradient><radialGradient id="sp" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#EAB308"/><stop offset=".45" stop-color="#F28A3C"/><stop offset=".75" stop-color="#EF426F"/><stop offset="1" stop-color="#982084"/></radialGradient></defs><rect width="420" height="880" fill="url(#so)"/><circle cx="370" cy="790" r="140" fill="url(#sp)"/><circle cx="370" cy="790" r="180" fill="none" stroke="#982084" stroke-width="2" stroke-dasharray="8 10" opacity=".45"/><circle cx="30" cy="120" r="70" fill="#EF426F" opacity=".08"/></svg>`;
  $('#mid').innerHTML = '';
  $('#near').innerHTML = '';
}
const scene = (v) =>
  S.cur === 'mercado' ? sceneMercado(v) : S.cur === 'festival' ? sceneFestival(v) : sceneSoft();
$('#phone').addEventListener('pointermove', (e) => {
  const r = e.currentTarget.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width - 0.5,
    y = (e.clientY - r.top) / r.height - 0.5;
  [
    ['#far', 6],
    ['#mid', 12],
    ['#near', 22],
  ].forEach(([s, f]) => ($(s).style.transform = `translate(${-x * f}px,${(-y * f) / 2}px)`));
});
