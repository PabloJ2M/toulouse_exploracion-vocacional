/* ---- panel ---- */
function logEvidence(t, old) {
  if (!old) (S.log = S.log || []).push(t);
  const l = $('#log');
  l.innerHTML = `<p>${t}</p>` + l.innerHTML.replace('<p>Aún no hay elecciones.</p>', '');
}
function bars() {
  $('#bars').innerHTML = K.map((k) => {
    const v = interest(k),
      a = autoK(k);
    return `<div class="bar"><b style="color:${D[k].c}">${D[k].n}</b><div class="t"><i style="width:${v * 100}%;background:${D[k].c}"></i><u style="width:${a == null ? 0 : a * 100}%"></u></div><span>${Math.round(v * 100)}</span></div>`;
  }).join('');
  $('#fam').innerHTML = played().length
    ? '<h3 style="margin-top:14px">Orden de caminos</h3>' +
      famRank()
        .slice(0, 6)
        .map((x) => `<p><span>${x.f.n}</span><b>${x.a.toFixed(2)}</b></p>`)
        .join('') +
      '<p style="color:#6B7A90;font-size:11px;display:block">Similitud coseno entre el perfil y la huella RIASEC de cada familia. Uso interno: el chico no ve cifras.</p>'
    : '';
}
$('#labBtn').onclick = () => {
  S.lab = !S.lab;
  $('#labBtn').setAttribute('aria-pressed', S.lab);
  $('#lab').classList.toggle('on', S.lab);
  ui.classList.toggle('lab-on', S.lab);
  bars();
  fit();
};
