/* Capa de datos. Hoy guarda en el navegador (localStorage).
   Para activar Firebase:
   1) Pega tu configuración web en js/config.js.
   2) Habilita Authentication > Anónimo y crea la base Firestore.
   3) Publica estas reglas:
      match /usuarios/{uid}/sesiones/{id} {
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
   El nombre nunca se envía y nada sale sin el consentimiento (ok2). */
(() => {
  const KEY = 'semana-prueba:v1';
  const SDK = 'https://cdn.jsdelivr.net/npm/firebase@10.14.1/';
  const script = (file) =>
    new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = SDK + file;
      s.onload = ok;
      s.onerror = no;
      document.head.append(s);
    });

  let col = null;
  const ready = !FIREBASE_CONFIG
    ? Promise.resolve()
    : (async () => {
        await script('firebase-app-compat.js');
        await Promise.all([
          script('firebase-auth-compat.js'),
          script('firebase-firestore-compat.js'),
        ]);
        firebase.initializeApp(FIREBASE_CONFIG);
        const { user } = await firebase.auth().signInAnonymously();
        col = firebase.firestore().collection('usuarios').doc(user.uid).collection('sesiones');
      })().catch((e) => console.warn('Firebase no disponible', e));

  window.Data = {
    load() {
      try {
        return JSON.parse(localStorage.getItem(KEY));
      } catch {
        return null;
      }
    },
    clear() {
      try {
        localStorage.removeItem(KEY);
      } catch {}
    },
    save(state) {
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch {}
      if (!FIREBASE_CONFIG || !state.ok2) return;
      const { name, ...anon } = JSON.parse(JSON.stringify(state));
      ready
        .then(
          () =>
            col &&
            col
              .doc(anon.id)
              .set({ ...anon, actualizado: firebase.firestore.FieldValue.serverTimestamp() }),
        )
        .catch((e) => console.warn('No se pudo sincronizar', e));
    },
  };
})();
