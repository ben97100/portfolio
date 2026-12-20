# Politique de sécurité

Tu as trouvé une faille sur ce portfolio ou son API ? Merci de **ne pas ouvrir d'issue publique**.

Signale-la de façon privée : onglet **Security → Report a vulnerability** de ce dépôt
(https://github.com/ben97100/portfolio/security/advisories/new). Je réponds sous 7 jours.

## Mesures en place

- API : en-têtes de sécurité (Helmet), CORS limité au site, limites de débit (300 req / 15 min,
  5 messages de contact / heure), corps de requête plafonnés à 10 Ko, filtres MongoDB assainis
  contre l'injection NoSQL, validation stricte du formulaire de contact, erreurs sans détails internes.
- Site : Content-Security-Policy, protection anti-clickjacking, aucune donnée personnelle sensible
  publiée (ni adresse, ni téléphone), adresse e-mail assemblée à l'exécution.
- Dépôt : branche `main` protégée, CI obligatoire (tests, build, détection de secrets, audit des
  dépendances), mises à jour de sécurité par Dependabot.
