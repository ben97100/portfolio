// Réveille l'API Render. Un démarrage à froid prend 15 à 35 s, parfois avec des 502 passagers :
// d'où un délai large et quelques nouvelles tentatives.
const TENTATIVES = 3;
const DELAI_MAX_MS = 90_000;
const PAUSE_MS = 10_000;

export async function reveiller(url, pause = PAUSE_MS) {
  let erreur;
  for (let essai = 1; essai <= TENTATIVES; essai += 1) {
    const debut = Date.now();
    try {
      const reponse = await fetch(url, { signal: AbortSignal.timeout(DELAI_MAX_MS) });
      await reponse.body?.cancel();
      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      console.log(`API éveillée en ${Date.now() - debut} ms (essai ${essai})`);
      return;
    } catch (err) {
      erreur = err;
      console.warn(`Essai ${essai} en échec : ${err.message}`);
      if (essai < TENTATIVES) await new Promise((r) => setTimeout(r, pause));
    }
  }
  // L'exception marque l'exécution en erreur dans le tableau de bord Cloudflare.
  throw new Error(`API injoignable après ${TENTATIVES} essais`, { cause: erreur });
}

export default {
  async scheduled(_evenement, env) {
    await reveiller(env.URL_SANTE);
  },
};
