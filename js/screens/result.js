/* ---- resultado ---- */
function bubbles() {
  const pos = [
      [150, 62],
      [226, 108],
      [226, 196],
      [150, 242],
      [74, 196],
      [74, 108],
    ],
    r = ranked();
  return `<svg class="bub" viewBox="0 0 300 300" width="300" height="300">${[...Array(6).keys()]
    .map((i) => {
      const [x1, y1] = pos[i],
        [x2, y2] = pos[(i + 1) % 6];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#44009922" stroke-width="2" stroke-dasharray="3 6"/>`;
    })
    .join(
      '',
    )}<circle cx="150" cy="152" r="26" fill="#fff"/><circle cx="150" cy="152" r="34" fill="none" stroke="#44009933" stroke-dasharray="4 5"/>
 ${K.map((k, i) => {
   const v = interest(k),
     rad = 16 + v * 38,
     [x, y] = pos[i],
     top = r.indexOf(k) < 2;
   return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${D[k].c}" opacity="${top ? 1 : 0.38}"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${top ? 12 : 10.5}" fill="${top ? '#fff' : '#1A2E4A'}">${D[k].n}</text>`;
 }).join('')}</svg>`;
}
function result() {
  S.cur = null;
  S.resultado = summarizeResult();
  scene();
  hero.style.display = 'none';
  hud('TU PERFIL', 100);
  const r = ranked(),
    fr = famRank(),
    pl = played();
  let all = false;
  const draw = () => {
    view.html = `<div class="full res" style="padding-top:66px"><div class="av" style="height:220px">${avatar(
      'front',
      r.slice(0, 2).map((k) => D[k].c),
    )}</div><h1 style="font-size:26px">${esc(S.name)}</h1>
 <p class="lbl" style="text-align:center;margin-top:10px">TU PERFIL DE INTERESES</p>${bubbles()}<p style="text-align:center;font-size:12px;color:#6B7A90;margin:0">Según tus elecciones en ${pl.length} ${pl.length > 1 ? 'experiencias' : 'experiencia'}</p>
 <div class="quote">${D[r[0]].q}</div>
 <p class="lbl">CAMINOS PARA EXPLORAR</p>${(all ? fr : fr.slice(0, 3)).map((x, j) => `<div class="rp"><span class="ic" style="background:${FC[j % 6]}22">${icon(x.f.ic, FC[j % 6] === '#EAB308' ? '#B07A00' : FC[j % 6])}</span><span><h4>${x.f.n}</h4><p>${x.f.c}</p></span></div>`).join('')}
 ${all ? '' : '<button class="more" id="all">Ver todos los caminos</button>'}
 <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px"><button class="btn" id="other">${Object.keys(X).some((id) => !S.w[id]?.done) ? 'Jugar otra experiencia' : 'Ver experiencias'}</button><button class="btn alt" id="again">Volver a empezar</button></div></div>`;
    $('#all') &&
      ($('#all').onclick = () => {
        all = true;
        draw();
      });
    $('#other') && ($('#other').onclick = () => show(pick));
    $('#again').onclick = () => {
      Data.clear();
      location.reload();
    };
  };
  draw();
}