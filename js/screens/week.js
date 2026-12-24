/* ---- la semana ---- */
function dayCard(d, mode, nextFn, v) {
  scene(v);
  hero.style.display = 'none';
  view.html = `<div class="day"><svg class="disc" viewBox="0 0 250 250"><defs><radialGradient id="dg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#EAB308"/><stop offset=".5" stop-color="#EF426F"/><stop offset="1" stop-color="#440099"/></radialGradient></defs><circle cx="125" cy="125" r="100" fill="url(#dg)"/><circle cx="125" cy="125" r="122" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 10"/><text x="125" y="140" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="44" fill="#fff">${d[0].slice(0, 3).toUpperCase()}</text></svg><div style="background:#fff;border-radius:26px;padding:20px 20px 22px;box-shadow:0 8px 0 #44009918"><small>${d[0].toUpperCase()}</small><h2>${d[1]}</h2><p>${d[2]}</p>${mode ? `<span class="mode">${mode}</span>` : ''}</div></div>${nextBtn('Empezar el día')}`;
  $('#nx').onclick = () => show(nextFn);
}
function monday() {
  hud(experience().n.toUpperCase() + ' · LUNES', 18);
  dayCard(experience().mon, null, mondayTalk);
}
function mondayTalk() {
  scene();
  drawHero();
  heroAt(0);
  view.html = say(`¡Hola, ${esc(S.name)}! ${experience().mon[3]}`) + nextBtn('Vamos');
  $('#nx').onclick = () => show(tuesday);
}
function tuesday() {
  hud(experience().n.toUpperCase() + ' · MARTES', 22);
  dayCard(experience().tue, 'Tú eliges', swipe);
}
function swipe() {
  const w = week(),
    x = experience();
  scene();
  drawHero();
  heroAt(0);
  if (w.swi >= x.sw.length) return show(wednesday);
  hud(x.n.toUpperCase() + ' · MARTES', 22 + w.swi);
  const [k, t, ic] = x.sw[w.swi];
  view.html =
    say(x.tue[3]) +
    `<div class="poster" id="pg"><div class="ill">${icon(ic)}</div><p>${t}</p>${tag(k, 'swipe')}</div><div class="dots">${x.sw.map((_, j) => `<i class="${j <= w.swi ? 'on' : ''}"></i>`).join('')}</div><div class="swb"><button class="round no" id="n">${icon('x', '#6B7A90', 3)}Paso</button><button class="round yes" id="y">${icon('heart', '#fff', 3)}Me apunto</button></div>`;
  const pg = $('#pg');
  let x0 = null,
    dx = 0;
  const vote = (v) => {
    w.sw[w.swi] = v;
    w.swi++;
    logEvidence(`${x.n} · swipe "${t}" → ${v ? 'me apunto' : 'paso'} (${D[k].n})`);
    bars();
    pg.style.transform = `translateX(${v ? 340 : -340}px) rotate(${v ? 14 : -14}deg)`;
    pg.style.opacity = 0;
    setTimeout(() => show(swipe, false), 230);
  };
  $('#y').onclick = () => vote(1);
  $('#n').onclick = () => vote(0);
  pg.onpointerdown = (e) => {
    x0 = e.clientX;
    pg.setPointerCapture(e.pointerId);
    pg.style.transition = 'none';
  };
  pg.onpointermove = (e) => {
    if (x0 == null) return;
    dx = (e.clientX - x0) / (window.__s || 1);
    pg.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  };
  pg.onpointerup = () => {
    pg.style.transition = '';
    if (Math.abs(dx) > 90) vote(dx > 0 ? 1 : 0);
    else pg.style.transform = '';
    x0 = null;
    dx = 0;
  };
}
onkeydown = (e) => {
  if (hist[hist.length - 1] !== swipe) return;
  if (e.key === 'ArrowRight') $('#y')?.click();
  if (e.key === 'ArrowLeft') $('#n')?.click();
};
function wednesday() {
  hud(experience().n.toUpperCase() + ' · MIÉRCOLES', 36);
  dayCard(experience().wed, 'Tú eliges', walk);
}
function walk() {
  const w = week(),
    x = experience();
  scene();
  drawHero();
  heroAt(220);
  hud(x.n.toUpperCase() + ' · MIÉRCOLES', 40);
  let cur = 0;
  const HL = ['No me atrae', 'Un poco', 'Me gusta', 'Me atrae mucho', '¡Me encanta!'];
  const draw = () => {
    view.html =
      say(x.wed[3]) +
      `<div class="street">${x.st.map(([k, h, p, ic], j) => `<div class="stall" style="--c1:${FC[j]}"><div class="aw"></div><div class="art"><span>${icon(ic, FC[j] === '#EAB308' ? '#B07A00' : FC[j])}</span></div><div class="in"><h4>${h}</h4><p>${p}</p><div class="hearts">${[1, 2, 3, 4].map((v) => `<button data-k="${k}" data-v="${v}" class="${(w.st[k] || 0) >= v ? 'on' : ''}" aria-label="${v} corazones">${icon('heart', (w.st[k] || 0) >= v ? '#EF426F' : '#C9B8E6', 3)}</button>`).join('')}</div><div class="hl">${w.st[k] != null ? HL[w.st[k]] : 'Toca los corazones · o deja vacío si no te atrae'}</div>${tag(k, 'termómetro')}<div style="margin-top:8px"><button class="pill" data-z="${k}" style="font-size:11px;padding:6px 10px">No me atrae</button></div></div></div>`).join('')}</div><div class="pager">${x.st.map(([k]) => `<i class="${w.st[k] != null ? 'on' : ''}"></i>`).join('')}</div>${nextBtn('Seguir', Object.keys(w.st).length < 6)}`;
    const rate = (k, v) => {
      w.st[k] = v;
      bars();
      draw();
      setTimeout(() => {
        const i = x.st.findIndex((z) => z[0] === k);
        if (i < 5)
          ui.querySelector('.street')?.scrollTo({ left: (i + 1) * 292, behavior: 'smooth' });
      }, 250);
    };
    ui.querySelectorAll('.hearts button').forEach(
      (b) => (b.onclick = () => rate(b.dataset.k, +b.dataset.v)),
    );
    ui.querySelectorAll('[data-z]').forEach((b) => (b.onclick = () => rate(b.dataset.z, 0)));
    $('#nx').onclick = () => {
      logEvidence(`${x.n} · zonas: ${K.map((k) => D[k].n + ' ' + w.st[k] + '/4').join(', ')}`);
      show(stand);
    };
  };
  draw();
}
function stand() {
  const w = week(),
    x = experience();
  heroAt(220);
  hud(x.n.toUpperCase() + ' · MIÉRCOLES', 46);
  const draw = () => {
    view.html =
      say(
        `Este es tu ${S.cur === 'mercado' ? 'puesto' : 'espacio'}. Llévate 4 cosas para armarlo.`,
      ) +
      `<div class="slots4">${[...Array(4).keys()]
        .map((i) => {
          const j = w.it[i];
          return `<div class="slot ${j != null ? 'filled' : ''}">${j != null ? icon(x.it[j][2]) : ''}</div>`;
        })
        .join(
          '',
        )}</div><div class="shelf">${x.it.map(([k, t, ic], j) => `<button class="tok ${w.it.includes(j) ? 'on' : ''}" data-j="${j}"><span class="tc">${icon(ic)}</span>${t}${tag(k)}</button>`).join('')}</div>${nextBtn('Listo', w.it.length !== 4)}`;
    ui.querySelectorAll('.tok').forEach(
      (b) =>
        (b.onclick = () => {
          const j = +b.dataset.j,
            i = w.it.indexOf(j);
          if (i >= 0) w.it.splice(i, 1);
          else if (w.it.length < 4) w.it.push(j);
          bars();
          draw();
        }),
    );
    $('#nx').onclick = () => {
      logEvidence(`${x.n} · puesto: ${w.it.map((j) => D[x.it[j][0]].n).join(', ')}`);
      show(thursday);
    };
  };
  draw();
}
function thursday() {
  hud(experience().n.toUpperCase() + ' · JUEVES', 54);
  dayCard(experience().thu, 'Te piden ayuda', crisis, 'storm');
}
function crisis() {
  const w = week(),
    x = experience();
  scene('storm');
  drawHero();
  heroAt(240);
  hud(x.n.toUpperCase() + ' · JUEVES', 58);
  const B = [
    [0, 'x', 'No es lo mío'],
    [0.5, 'meh', 'Me da igual'],
    [1, 'heart', 'Me encanta'],
  ];
  const draw = () => {
    view.html =
      say(x.thu[3]) +
      `<div class="notes">${x.cl.map(([k, t], j) => `<div class="post" style="animation-delay:${j * 0.05}s"><p>${t}</p><div class="stk">${B.map(([v, ic, l]) => `<button data-j="${j}" data-v="${v}" class="${w.cl[j] === v ? 'on' : ''}" aria-label="${l}">${icon(ic, '#1A2E4A', 3)}</button>`).join('')}</div><div class="pick">${B.find((b) => b[0] === w.cl[j])?.[2] || 'Elige una'}</div>${tag(k, 'clasificar')}</div>`).join('')}<div class="legend">${B.map(([v, ic, l]) => `<span>${icon(ic, '#1A2E4A', 3)}${l}</span>`).join('')}</div></div>${nextBtn('Seguir', Object.keys(w.cl).length < 6)}`;
    ui.querySelectorAll('.stk button').forEach(
      (b) =>
        (b.onclick = () => {
          w.cl[b.dataset.j] = +b.dataset.v;
          bars();
          draw();
        }),
    );
    $('#nx').onclick = () => {
      logEvidence(`${x.n} · crisis: 6 tareas clasificadas`);
      show(toolbox);
    };
  };
  draw();
}
function toolbox() {
  const w = week(),
    x = experience();
  scene('storm');
  heroAt(240);
  hud(x.n.toUpperCase() + ' · JUEVES', 64);
  const L = ['', 'Nada', 'Poco', 'Bastante', 'Mucho'];
  const draw = () => {
    view.html =
      say('Para salir de esta, ¿de qué te animarías a encargarte?') +
      `<div class="box">${x.tl.map(([k, t, ic], j) => `<div class="tool" style="animation-delay:${j * 0.04}s"><div class="ic">${icon(ic)}</div><div><p>${t}</p><div class="meter">${[1, 2, 3, 4].map((v) => `<button data-k="${k}" data-v="${v}" class="${(w.tl[k] || 0) >= v ? 'on' : ''}" aria-label="${L[v]}"></button>`).join('')}<em>${w.tl[k] ? L[w.tl[k]] : '¿Cuánto?'}</em></div>${tag(k, 'autoeficacia')}</div></div>`).join('')}</div>${nextBtn('Terminar el día', Object.keys(w.tl).length < 6)}`;
    ui.querySelectorAll('.meter button').forEach(
      (b) =>
        (b.onclick = () => {
          w.tl[b.dataset.k] = +b.dataset.v;
          bars();
          draw();
        }),
    );
    $('#nx').onclick = () => {
      logEvidence(
        `${x.n} · autoeficacia: ${K.map((k) => D[k].n + ' ' + w.tl[k] + '/4').join(', ')}`,
      );
      drawHero();
      show(friday);
    };
  };
  draw();
}
function friday() {
  hud(experience().n.toUpperCase() + ' · VIERNES', 72);
  dayCard(experience().fri, 'Tú eliges', lead);
}
function lead() {
  const w = week(),
    x = experience();
  scene();
  drawHero();
  heroAt(260);
  hud(x.n.toUpperCase() + ' · VIERNES', 76);
  const fr = famRank();
  let all = false;
  const draw = () => {
    const list = all ? fr : fr.slice(0, 3);
    const sel = w.fri;
    view.html =
      say(x.fri[3]) +
      `<div class="paths" style="${all ? 'bottom:96px;overflow:auto;padding-bottom:8px' : ''}">${list
        .map(
          (r, j) =>
            `<button class="path ${sel && sel.i === r.i ? 'on' : ''}" data-i="${r.i}" style="animation-delay:${j * 0.05}s"><span class="ic" style="background:${FC[j % 6]}22">${icon(r.f.ic, FC[j % 6] === '#EAB308' ? '#B07A00' : FC[j % 6])}</span><span><h4>${r.f.n}</h4><p>${r.f.c}</p>${tag(
              null,
              'huella: ' +
                K.filter((k) => r.f.v[k] >= 0.7)
                  .map((k) => D[k].n)
                  .join(' + '),
            )}</span></button>`,
        )
        .join(
          '',
        )}${all ? '' : '<button class="more" id="all" style="background:#ffffffd9;border-radius:999px;padding:10px">Ver todos los caminos</button>'}</div>${nextBtn('Seguir', !sel)}`;
    ui.querySelectorAll('.path').forEach(
      (b) =>
        (b.onclick = () => {
          const i = +b.dataset.i;
          w.fri = { i, sub: null, conf: 0 };
          draw();
        }),
    );
    $('#all') &&
      ($('#all').onclick = () => {
        all = true;
        draw();
      });
    $('#nx').onclick = () => {
      logEvidence(`${x.n} · viernes: lidera ${F[w.fri.i].n}`);
      show(leadDetail);
    };
  };
  draw();
}
function leadDetail() {
  const w = week(),
    x = experience(),
    f = F[w.fri.i];
  heroAt(260);
  hud(x.n.toUpperCase() + ' · VIERNES', 80);
  const L = ['Nada', 'Poco', 'Bastante', 'Mucho'];
  const draw = () => {
    view.html =
      say(
        f.sub
          ? `¿Qué parte de ${f.n.toLowerCase()} lideras mañana?`
          : `Mañana lideras ${f.n.toLowerCase()}.`,
      ) +
      `<div class="sheet"><h3>${f.n}</h3>${f.sub ? `<div class="subs">${f.sub.map((s, j) => `<button data-j="${j}" class="${w.fri.sub === j ? 'on' : ''}">${s}</button>`).join('')}</div>` : `<p>${f.c}</p>`}${!f.sub || w.fri.sub != null ? `<div class="grow"><p style="font-weight:700;margin-top:16px">¿Qué tan capaz te sientes de liderarlo?</p><div class="conf">${L.map((l, j) => `<button data-c="${j + 1}" class="${w.fri.conf === j + 1 ? 'on' : ''}">${l}</button>`).join('')}</div>${tag(null, 'autoeficacia del camino elegido')}</div>` : ''}</div>${nextBtn('Al sábado', !(w.fri.conf && (!f.sub || w.fri.sub != null)))}`;
    ui.querySelectorAll('.subs button').forEach(
      (b) =>
        (b.onclick = () => {
          w.fri.sub = +b.dataset.j;
          draw();
        }),
    );
    ui.querySelectorAll('.conf button').forEach(
      (b) =>
        (b.onclick = () => {
          w.fri.conf = +b.dataset.c;
          draw();
        }),
    );
    $('#nx').onclick = () => {
      logEvidence(`${f.n}${f.sub ? ' → ' + f.sub[w.fri.sub] : ''} · autoeficacia ${w.fri.conf}/4`);
      show(saturday);
    };
  };
  draw();
}
function saturday() {
  hud(experience().n.toUpperCase() + ' · SÁBADO', 86);
  dayCard(experience().sat, null, finale, 'party');
}
function finale() {
  const w = week(),
    x = experience();
  scene('party');
  drawHero();
  heroAt(0);
  w.done = true;
  const top = ranked()[0];
  hud(x.n.toUpperCase() + ' · SÁBADO', 90);
  view.html =
    say(`${x.sat[3]} ${D[top].v}. Gracias por esta semana, ${esc(S.name)}.`) +
    nextBtn('Ver mi perfil');
  $('#nx').onclick = () => show(S.post ? result : clarity2);
}
function clarity2() {
  S.cur = null;
  scene();
  hero.style.display = 'none';
  hud('ANTES DEL RESULTADO', 94);
  view.html = `<div class="full"><h1 style="font-size:28px">Y ahora…</h1><p class="lead">¿Qué tan claro tienes qué te gustaría estudiar?</p>${scaleUI('c2', S.post)}<div>${tag(null, 'claridad vocacional · después')}</div><div style="margin-top:26px"><button class="btn" id="go" ${S.post ? '' : 'disabled'}>Ver mi perfil</button></div></div>`;
  bindScale('c2', (v) => {
    S.post = v;
    $('#go').disabled = false;
  });
  $('#go').onclick = () => show(result);
}