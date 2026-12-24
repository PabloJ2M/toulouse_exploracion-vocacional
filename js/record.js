/* Lo único que sale a la base de datos: un resumen legible por usuario. */
const buildRecord = (s) => ({
  nombre: s.name === 'Tú' ? '' : s.name,
  edad: s.age,
  permisos: { estudiante: !!s.ok2, apoderado: !!s.ok1 },
  personaje: {
    piel: s.av.skin,
    peinado: AVATAR.hair[s.av.hair],
    colorPelo: s.av.hc,
    ropa: AVATAR.top[s.av.top],
    colorRopa: s.av.tc,
    accesorio: AVATAR.acc[s.av.acc],
  },
  experienciasCompletadas: Object.keys(s.w)
    .filter((id) => s.w[id].done)
    .map((id) => X[id].n),
  resultado: s.resultado || null,
});

/* El perfil tal como lo ve el estudiante: intereses de 0 a 100 y sus 3 caminos. */
const summarizeResult = () => ({
  intereses: Object.fromEntries(K.map((k) => [D[k].n, Math.round(interest(k) * 100)])),
  carreras: famRank()
    .slice(0, 3)
    .map((x) => x.f.n),
});
