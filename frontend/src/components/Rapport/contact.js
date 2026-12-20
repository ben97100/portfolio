// Coordonnées publiques. L'adresse e-mail est assemblée à l'exécution : elle n'apparaît
// jamais en clair dans le code livré, ce qui gêne les robots qui aspirent les e-mails.
const PARTIES = ['benoit.maillot', 'epitech.eu'];

export const EMAIL = PARTIES.join('@');
export const GITHUB = 'https://github.com/ben97100';
export const LINKEDIN = 'https://www.linkedin.com/in/benoît-maillot-5551bb347';

// Le flag du mini-CTF, caché dans le pied de page et validé par la commande « submit » du terminal.
export const FLAG = 'flag{tu_as_lu_jusqu_au_bout}';

// Mettre à true quand le nouveau CV (sans adresse ni téléphone) est déposé dans public/cv.pdf.
export const CV_DISPONIBLE = false;
