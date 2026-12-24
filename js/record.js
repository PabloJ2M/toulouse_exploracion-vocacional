/* Lo único que sale a la base de datos: un resumen legible por usuario. */
const buildRecord = (s) => ({
  name: s.name === 'Tú' ? '' : s.name,
  age: s.age,
  consent: { self: !!s.ok2, guardian: !!s.ok1 },
  character: {
    skin: s.av.skin,
    hairStyle: AVATAR.hair[s.av.hair],
    hairColor: s.av.hc,
    outfit: AVATAR.top[s.av.top],
    outfitColor: s.av.tc,
    accessory: AVATAR.acc[s.av.acc],
  },
  completedExperiences: Object.keys(s.w)
    .filter((id) => s.w[id].done)
    .map((id) => X[id].n),
  results: s.results || null,
});

/* El perfil tal como lo ve el estudiante: intereses de 0 a 100 y sus 3 caminos.
   B Build (Construir) · I Investigate (Investigar) · C Create (Crear)
   S Support (Acompañar) · E Enterprise (Emprender) · O Organize (Organizar) */
const INTEREST_CODES = { H: 'B', I: 'I', C: 'C', A: 'S', E: 'E', O: 'O' };
const summarizeResult = () => ({
  interests: Object.fromEntries(K.map((k) => [INTEREST_CODES[k], Math.round(interest(k) * 100)])),
  careers: famRank()
    .slice(0, 3)
    .map((x) => x.f.n),
});
