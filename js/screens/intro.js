/* ---- pantallas previas ---- */
function welcome() {
  S.cur = null;
  scene();
  hero.style.display = 'none';
  hud('SEMANA DE PRUEBA', 2);
  view.html = `<div class="full"><h1>Tu semana de prueba</h1><p class="lead">Te sumas por una semana a un equipo que tiene que lograr algo difícil. Cada día pasan cosas: a veces eliges dónde ayudar, a veces te piden ayuda. El sábado ves el resultado.</p>
 <div class="steps3"><div class="st"><span style="background:var(--ro)">1</span><p>Creas tu personaje y eliges una experiencia</p></div><div class="st"><span style="background:#F28A3C">2</span><p>Vives una semana: de lunes a sábado, unos 8 minutos</p></div><div class="st"><span style="background:var(--mo)">3</span><p>Te llevas tu perfil de intereses y caminos para explorar</p></div></div>
 <p style="font-size:13px;color:#5a6a80;margin:0 0 18px">No es un examen: no hay respuestas correctas. Elige lo que de verdad harías.</p><button class="btn" id="go">Empezar</button> ${prev ? '<button class="btn alt" id="res">Continuar</button>' : ''}</div>`;
  $('#go').onclick = () => show(consent);
  $('#res') &&
    ($('#res').onclick = () => {
      S.cur = prevCur;
      show(STEPS[prev]);
    });
}
function consent() {
  hud('ANTES DE EMPEZAR', 5);
  const draw = () => {
    const minor = S.age && S.age !== '18 o más',
      ok = S.age && S.ok2 && (!minor || S.ok1);
    view.html = `<div class="full"><h1 style="font-size:28px">Antes de empezar</h1><p class="lead">Dos datos para cuidar tu información.</p>
 <div class="field"><b>¿Cuántos años tienes?</b><div class="opts">${['13–14', '15–16', '17', '18 o más'].map((a) => `<button class="pill ${S.age === a ? 'on' : ''}" data-a="${a}">${a}</button>`).join('')}</div></div>
 ${minor ? `<label class="chk"><input type="checkbox" id="c1" ${S.ok1 ? 'checked' : ''}>Mi madre, padre o apoderado sabe que estoy jugando y está de acuerdo.</label>` : ''}
 <label class="chk"><input type="checkbox" id="c2" ${S.ok2 ? 'checked' : ''}>Acepto que mis respuestas se usen, sin mi nombre, para mejorar esta herramienta.</label>
 <p style="font-size:11px;color:#6B7A90">Prototipo en prueba: tus respuestas y tu personaje se guardan en nuestra base de datos, sin tu nombre.</p><button class="btn" id="go" ${ok ? '' : 'disabled'}>Seguir</button></div>`;
    ui.querySelectorAll('[data-a]').forEach(
      (b) =>
        (b.onclick = () => {
          S.age = b.dataset.a;
          draw();
        }),
    );
    $('#c1') &&
      ($('#c1').onchange = (e) => {
        S.ok1 = e.target.checked;
        draw();
      });
    $('#c2').onchange = (e) => {
      S.ok2 = e.target.checked;
      draw();
    };
    $('#go').onclick = () => show(clarity);
  };
  draw();
}
function scaleUI(id, val) {
  return `<div class="scale" id="${id}">${[1, 2, 3, 4, 5].map((v) => `<button data-v="${v}" class="${val === v ? 'on' : ''}" aria-label="${v} de 5">${v}</button>`).join('')}</div><div class="scl"><span>Nada claro</span><span>Muy claro</span></div>`;
}
function bindScale(id, cb) {
  ui.querySelectorAll('#' + id + ' button').forEach(
    (b) =>
      (b.onclick = () => {
        ui.querySelectorAll('#' + id + ' button').forEach((x) => x.classList.toggle('on', x === b));
        cb(+b.dataset.v);
      }),
  );
}
function clarity() {
  hud('ANTES DE EMPEZAR', 8);
  view.html = `<div class="full"><h1 style="font-size:28px">Una pregunta rápida</h1><p class="lead">Hoy, ¿qué tan claro tienes qué te gustaría estudiar?</p>${scaleUI('ct', S.pre)}<div>${tag(null, 'claridad vocacional · antes')}</div><div style="margin-top:26px"><button class="btn" id="go" ${S.pre ? '' : 'disabled'}>Seguir</button></div></div>`;
  bindScale('ct', (v) => {
    S.pre = v;
    $('#go').disabled = false;
  });
  $('#go').onclick = () => show(creator);
}
function creator() {
  hud('TU PERSONAJE', 11);
  const skins = ['#F3D2B5', '#E0AC82', '#C68A5E', '#8D5A3B', '#5C3A24'],
    hcs = ['#2B1B14', '#6B3A1E', '#C9822F', '#EF426F', '#440099'],
    tcs = ['#EF426F', '#EAB308', '#440099', '#0EA5A0', '#2F80ED', '#1A2E4A'];
  const sw = (k, arr) =>
    arr
      .map(
        (c) =>
          `<button class="sw ${S.av[k] === c ? 'on' : ''}" style="background:${c}" data-k="${k}" data-v="${c}" aria-label="color"></button>`,
      )
      .join('');
  const pl = (k, arr) =>
    arr
      .map(
        (n, i) =>
          `<button class="pill ${S.av[k] === i ? 'on' : ''}" data-k="${k}" data-v="${i}">${n}</button>`,
      )
      .join('');
  const draw = () => {
    view.html = `<div class="full" style="padding-top:66px"><div class="av">${avatar('front')}</div>
 <div class="row"><b>Nombre</b><input type="text" id="nm" maxlength="16" placeholder="¿Cómo se llama?" value="${esc(S.name)}"></div>
 <div class="row"><b>Piel</b><div class="opts">${sw('skin', skins)}</div></div><div class="row"><b>Peinado</b><div class="opts">${pl('hair', ['Corto', 'Largo', 'Rizado', 'Moño'])}</div></div>
 <div class="row"><b>Color de pelo</b><div class="opts">${sw('hc', hcs)}</div></div><div class="row"><b>Ropa</b><div class="opts">${pl('top', ['Polo', 'Hoodie', 'Camisa'])}</div></div>
 <div class="row"><b>Color</b><div class="opts">${sw('tc', tcs)}</div></div><div class="row"><b>Accesorio</b><div class="opts">${pl('acc', ['Ninguno', 'Mochila', 'Audífonos', 'Gorra'])}</div></div>
 <div style="margin-top:16px"><button class="btn" id="go">Listo</button></div></div>`;
    ui.querySelectorAll('[data-k]').forEach(
      (b) =>
        (b.onclick = () => {
          const k = b.dataset.k;
          S.name = $('#nm').value;
          S.av[k] = ['hair', 'top', 'acc'].includes(k) ? +b.dataset.v : b.dataset.v;
          draw();
        }),
    );
    $('#go').onclick = () => {
      S.name = $('#nm').value.trim() || 'Tú';
      show(pick);
    };
  };
  draw();
}
function thumb(id) {
  return id === 'mercado'
    ? `<svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMid slice"><rect width="360" height="124" fill="#FFE3C7"/><circle cx="300" cy="34" r="22" fill="#FFC94D"/><path d="M0 124V74q180-60 360 0v50z" fill="#F4E3CF"/>${[0, 1, 2, 3].map((i) => `<path d="M${20 + i * 84} 100h70l-8-22h-54z" fill="${['#EF426F', '#EAB308', '#0EA5A0', '#6D5DF6'][i]}"/>`).join('')}</svg>`
    : id === 'festival'
      ? `<svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B5CF0"/><stop offset="1" stop-color="#FFB98A"/></linearGradient></defs><rect width="360" height="124" fill="url(#tf)"/><rect x="100" y="30" width="160" height="62" rx="4" fill="#1A1033"/><rect x="108" y="38" width="144" height="46" fill="#EF426F"/><rect y="100" width="360" height="24" fill="#7BC67E"/></svg>`
      : `<svg viewBox="0 0 360 124"><rect width="360" height="124" fill="#ECE4F6"/><circle cx="180" cy="62" r="30" fill="none" stroke="#440099" stroke-width="3" stroke-dasharray="6 8"/></svg>`;
}
function pick() {
  S.cur = null;
  scene();
  hero.style.display = 'none';
  hud('ELIGE TU EXPERIENCIA', 14);
  const done = Object.keys(S.w).filter((k) => S.w[k].done);
  const L = [
    ['mercado'],
    ['festival'],
    ['expedicion', 'La Expedición', 'Una estación científica en la Amazonía. Próximamente.'],
    ['ciudad', 'Ciudad 2040', 'La ciudad del futuro se diseña hoy. Próximamente.'],
  ];
  view.html = `<div class="full"><h1 style="font-size:28px">${done.length ? 'Elige otra experiencia' : 'Elige tu experiencia'}</h1><p class="lead" style="margin-bottom:6px">Cada experiencia es una semana distinta. ${done.length ? 'Si juegas otra, tu perfil se completa con las dos.' : 'Puedes jugar más de una.'}</p>${Object.keys(S.w).length ? '<button class="btn alt" id="rs">Reiniciar experiencias</button>' : ''}
 ${L.map(([id, n, d], j) => {
   const real = X[id],
     dn = done.includes(id);
   return `<button class="exp" data-x="${id}" style="animation-delay:${j * 0.06}s" ${real && !dn ? '' : 'disabled'}>${thumb(id)}<div class="w"><h3>${real ? real.n : n}${dn ? '<span class="done">Jugada</span>' : ''}</h3><p>${real ? real.d : d}</p></div></button>`;
 }).join('')}</div>`;
  ui.querySelectorAll('.exp:not([disabled])').forEach(
    (b) =>
      (b.onclick = () => {
        S.cur = b.dataset.x;
        S.w[S.cur] = S.w[S.cur] || newWeek();
        show(monday);
      }),
  );
  const rs = $('#rs');
  rs &&
    (rs.onclick = () => {
      if (!rs.dataset.ok) {
        rs.dataset.ok = 1;
        rs.textContent = 'Toca otra vez para borrar';
        return;
      }
      Object.assign(S, { w: {}, log: [], post: 0, id: newId() });
      $('#log').innerHTML = '<p>Aún no hay elecciones.</p>';
      bars();
      hist.splice(0, hist.length, welcome, pick);
      show(pick, false);
    });
}