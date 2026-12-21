// Buste 3D de Benoît, sculpté dans le code avec Three.js (aucun modèle téléchargé).
// Le visage est une seule sphère déformée sommet par sommet : mâchoire, pommettes, arcade,
// orbites, nez, lèvres et menton. Traits repris de sa photo : cheveux bruns courts dégradés
// sur les côtés, fine moustache, petit bouc, polo couleur taupe.
// Ce module n'est chargé qu'à l'affichage de l'avatar.
import {
  ACESFilmicToneMapping, AmbientLight, CapsuleGeometry, Color, CylinderGeometry, DirectionalLight, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, Scene, SphereGeometry,
  TorusGeometry, Vector3, WebGLRenderer, type BufferGeometry, type Material, type Object3D,
} from 'three';

export interface Avatar {
  /** Ouverture de la bouche, de 0 (fermée) à 1. */
  parler: (ouverture: number) => void;
  /** Direction du regard, de -1 à 1 sur chaque axe. */
  regarder: (x: number, y: number) => void;
  detruire: () => void;
}

const PEAU = new Color('#cf9573');
const CHEVEUX = new Color('#1c1410');

const mat = (couleur: Color | string, rugosite = 0.7) => new MeshStandardMaterial({ color: couleur, roughness: rugosite, metalness: 0 });

function place<T extends Object3D>(objet: T, x: number, y: number, z: number): T {
  objet.position.set(x, y, z);
  return objet;
}

const cloche = (d: number, s: number) => Math.exp(-(d * d) / (2 * s * s));
const lisse = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Forme du crâne, commune au visage et aux cheveux : mâchoire affinée, arrière plus profond. */
function crane(x: number, y: number, z: number): [number, number, number] {
  let X = x * 0.83;
  let Y = y;
  let Z = z;
  if (y < 0) {
    const k = -y;
    X *= 1 - 0.2 * k ** 2.4; // mâchoire marquée qui se resserre au menton
    Z *= 1 - 0.08 * k * k;
    Y *= 1 + 0.05 * k; // visage un peu plus long que rond
  }
  if (z < 0) Z *= 1.08;
  return [X, Y, Z];
}

/** Visage : la sphère est creusée et bombée là où sont les traits. */
function sculpterVisage(geo: BufferGeometry) {
  const pos = geo.getAttribute('position');
  const v = new Vector3();
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i).normalize();
    const { x, y, z } = v;
    const [X, Y, Z0] = crane(x, y, z);
    let Z = Z0;
    if (z > 0) {
      const devant = Math.min(1, z * 1.6);
      // Arcade sourcilière, orbites, pommettes.
      Z += 0.045 * cloche(y - 0.27, 0.06) * cloche(x, 0.4) * devant;
      Z -= 0.075 * (cloche(Math.hypot(x + 0.34, y - 0.1), 0.1) + cloche(Math.hypot(x - 0.34, y - 0.1), 0.1));
      Z += 0.04 * (cloche(Math.hypot(x + 0.46, y + 0.1), 0.14) + cloche(Math.hypot(x - 0.46, y + 0.1), 0.14));
      // Nez : l'arête part entre les yeux et s'élargit jusqu'à la pointe.
      if (y > -0.36 && y < 0.16) {
        const t = Math.min(1, (0.14 - y) / 0.4);
        const largeur = 0.045 + 0.06 * t * t;
        Z += (0.05 + 0.2 * t ** 1.8) * cloche(x, largeur) * lisse(-0.36, -0.27, y);
      }
      // Ailes du nez.
      Z += 0.035 * (cloche(Math.hypot(x + 0.09, y + 0.25), 0.045) + cloche(Math.hypot(x - 0.09, y + 0.25), 0.045));
      // Lèvres, sillon sous la lèvre, menton.
      Z += 0.055 * cloche(x, 0.15) * cloche(y + 0.46, 0.07);
      Z -= 0.02 * cloche(x, 0.1) * cloche(y + 0.6, 0.035);
      Z += 0.035 * cloche(x, 0.16) * cloche(y + 0.78, 0.09);
    }
    pos.setXYZ(i, X, Y, Z);
  }
  geo.computeVertexNormals();
}

/**
 * Cheveux : une coque autour du crâne. Sous la ligne d'implantation, les sommets rentrent
 * dans la tête (invisibles) ; au-dessus, ils prennent du volume et un peu de désordre.
 */
function sculpterCheveux(geo: BufferGeometry, ligne: { avant: number; cotes: number; arriere: number; golfes: number }, volume: number) {
  const pos = geo.getAttribute('position');
  const v = new Vector3();
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i).normalize();
    const { x, y, z } = v;
    const face = z / Math.max(1e-6, Math.hypot(x, z));
    const hauteur = ligne.cotes + (ligne.avant - ligne.cotes) * Math.max(face, 0) + (ligne.arriere - ligne.cotes) * Math.max(-face, 0)
      + ligne.golfes * Math.max(face, 0) * lisse(0.12, 0.42, Math.abs(x)); // tempes un peu dégagées
    const pousse = lisse(hauteur - 0.03, hauteur + 0.06, y);
    const desordre = 0.01 * Math.sin(x * 9 + y * 4) * Math.sin(z * 8 - y * 5);
    const houppe = 0.07 * cloche(Math.hypot(x, z - 0.55), 0.35) * lisse(0.5, 0.85, y); // mèche relevée vers l'avant
    const r = 0.95 + pousse * (0.055 + volume + desordre + houppe * Math.min(1, volume * 20));
    const [X, Y, Z] = crane(x * r, y * r, z * r);
    pos.setXYZ(i, X, Y, Z);
  }
  geo.computeVertexNormals();
}

export function creerAvatar(canvas: HTMLCanvasElement, animer: boolean): Avatar {
  const rendu = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  rendu.toneMapping = ACESFilmicToneMapping;
  rendu.toneMappingExposure = 1.05;
  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 0.1, 50);
  camera.position.set(0, 0.1, 6);

  // Éclairage portrait : lumière principale chaude, débouchage froid, liseré rouge (la couleur du site).
  scene.add(new HemisphereLight('#fff3e6', '#4d3c33', 1.1));
  scene.add(new AmbientLight('#ffffff', 0.25));
  const cle = new DirectionalLight('#fff1e2', 2.4);
  cle.position.set(2.2, 2.6, 4);
  scene.add(cle);
  const debouche = new DirectionalLight('#d6e4ff', 0.7);
  debouche.position.set(-3, 0.5, 3);
  scene.add(debouche);
  const contre = new DirectionalLight('#ff3b1f', 1.6);
  contre.position.set(-2.5, 1.8, -3);
  scene.add(contre);

  const buste = new Group();
  scene.add(buste);

  // Épaules, polo, col et cou.
  const polo = mat('#8a8070', 0.95);
  const epaules = place(new Mesh(new CapsuleGeometry(0.44, 1.45, 10, 32), polo), 0, -1.18, -0.12);
  epaules.rotation.z = Math.PI / 2;
  epaules.scale.set(1, 1, 0.7);
  buste.add(epaules);
  const poitrine = place(new Mesh(new CylinderGeometry(1.0, 0.92, 1.4, 40), polo), 0, -1.86, -0.12);
  poitrine.scale.z = 0.6;
  buste.add(poitrine);
  buste.add(place(new Mesh(new CylinderGeometry(0.3, 0.33, 0.7, 28), mat(PEAU, 0.6)), 0, -0.66, -0.08));
  const col = place(new Mesh(new TorusGeometry(0.34, 0.06, 12, 40), mat('#776d60', 0.95)), 0, -0.88, -0.06);
  col.rotation.x = Math.PI / 2 - 0.3;
  buste.add(col);
  buste.add(place(new Mesh(new CylinderGeometry(0.045, 0.045, 0.34, 10), mat('#6c6357')), 0, -1.13, 0.22));

  // Tête : tout est construit sur une sphère de rayon 1, puis mis à l'échelle.
  const tete = new Group();
  tete.position.set(0, 0.2, 0);
  tete.scale.setScalar(0.82);
  buste.add(tete);

  const geoVisage = new SphereGeometry(1, 128, 96);
  sculpterVisage(geoVisage);
  tete.add(new Mesh(geoVisage, mat(PEAU, 0.55)));

  // Dessus fourni et dégradé ras sur les côtés et l'arrière.
  const geoDessus = new SphereGeometry(1, 96, 64);
  sculpterCheveux(geoDessus, { avant: 0.56, cotes: 0.52, arriere: 0.42, golfes: 0.1 }, 0.05);
  tete.add(new Mesh(geoDessus, mat(CHEVEUX, 0.9)));
  const geoDegrade = new SphereGeometry(1, 96, 64);
  sculpterCheveux(geoDegrade, { avant: 0.62, cotes: 0.22, arriere: -0.55, golfes: 0.08 }, 0);
  tete.add(new Mesh(geoDegrade, mat('#5a4537', 1)));

  // Oreilles.
  for (const cote of [-1, 1]) {
    const oreille = place(new Mesh(new SphereGeometry(0.2, 20, 16), mat('#c88b69', 0.6)), cote * 0.84, 0.0, -0.06);
    oreille.scale.set(0.38, 1, 0.72);
    oreille.rotation.y = cote * 0.35;
    tete.add(oreille);
  }

  // Yeux : globe, iris, pupille et reflet ; chaque œil tourne pour suivre le regard.
  const yeux: Group[] = [];
  const paupieres: Mesh[] = [];
  const sourcils: Mesh[] = [];
  for (const cote of [-1, 1]) {
    const oeil = place(new Group(), cote * 0.285, 0.1, 0.79);
    const globe = new Mesh(new SphereGeometry(0.122, 32, 24), mat('#f3eee6', 0.25));
    const iris = place(new Mesh(new SphereGeometry(0.074, 24, 16), mat('#4b2e1c', 0.35)), 0, 0, 0.082);
    iris.scale.z = 0.45;
    const pupille = place(new Mesh(new SphereGeometry(0.036, 16, 12), mat('#0d0907', 0.2)), 0, 0, 0.11);
    pupille.scale.z = 0.4;
    const reflet = place(new Mesh(new SphereGeometry(0.012, 10, 8), new MeshBasicMaterial({ color: '#ffffff' })), 0.022, 0.024, 0.118);
    oeil.add(globe, iris, pupille, reflet);
    yeux.push(oeil);
    tete.add(oeil);

    // Paupière supérieure : une calotte de peau qui pivote pour cligner.
    const paupiere = place(
      new Mesh(new SphereGeometry(0.13, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat('#c4876a', 0.6)),
      cote * 0.285, 0.1, 0.79,
    );
    paupiere.rotation.x = -0.42;
    paupieres.push(paupiere);
    tete.add(paupiere);

    // Sourcil en arc, plus épais vers l'intérieur.
    const sourcil = place(new Mesh(new TorusGeometry(0.22, 0.032, 8, 24, 1.05), mat(CHEVEUX, 0.95)), cote * 0.31, 0.06, 0.93);
    sourcil.rotation.z = Math.PI / 2 - 0.575 + cote * 0.08;
    sourcil.scale.set(1, 0.9, 0.6);
    sourcils.push(sourcil);
    tete.add(sourcil);
  }

  // Bouche : lèvres et intérieur sombre qui s'ouvre avec la voix.
  const interieur = place(new Mesh(new SphereGeometry(0.1, 24, 16), mat('#3a1714', 0.8)), 0, -0.505, 0.86);
  interieur.scale.set(1.45, 0.15, 0.5);
  tete.add(interieur);
  const levreHaut = place(new Mesh(new CapsuleGeometry(0.03, 0.25, 6, 16), mat('#a8645a', 0.45)), 0, -0.47, 0.9);
  levreHaut.rotation.z = Math.PI / 2;
  levreHaut.scale.set(1, 1, 0.7);
  tete.add(levreHaut);
  const levreBas = place(new Mesh(new CapsuleGeometry(0.036, 0.21, 6, 16), mat('#b06c60', 0.45)), 0, -0.53, 0.895);
  levreBas.rotation.z = Math.PI / 2;
  levreBas.scale.set(1, 1, 0.7);
  tete.add(levreBas);

  // Fine moustache en arc et petit bouc sous la lèvre.
  const moustache = place(new Mesh(new TorusGeometry(0.45, 0.018, 6, 24, 0.62), mat('#3a2b22', 1)), 0, -0.855, 0.93);
  moustache.rotation.z = Math.PI / 2 - 0.31;
  moustache.scale.set(1, 1, 0.6);
  tete.add(moustache);
  const bouc = place(new Mesh(new SphereGeometry(0.06, 16, 12), mat('#6b4c3c', 1)), 0, -0.68, 0.87);
  bouc.scale.set(1.3, 0.8, 0.25);
  tete.add(bouc);

  let ouverture = 0;
  let bouche = 0;
  let animation = 0; // intensité de la parole, lissée
  let cible = { x: 0, y: 0 };
  let regard = { x: 0, y: 0 };
  let saccade = { x: 0, y: 0 };
  let prochaineSaccade = 1;
  let prochainClignement = 2;
  let image = 0;
  const debut = performance.now();

  function dimensionner() {
    const { clientWidth: l, clientHeight: h } = canvas;
    rendu.setSize(l, h, false);
    camera.aspect = l / h;
    camera.updateProjectionMatrix();
  }
  dimensionner();
  const observateur = new ResizeObserver(dimensionner);
  observateur.observe(canvas);

  function boucle(maintenant: number) {
    const t = (maintenant - debut) / 1000;
    regard = { x: regard.x + (cible.x - regard.x) * 0.07, y: regard.y + (cible.y - regard.y) * 0.07 };
    bouche += (ouverture - bouche) * 0.45;
    animation += ((ouverture > 0.05 ? 1 : 0) - animation) * 0.05;

    if (animer && t > prochaineSaccade) {
      // Petits mouvements d'yeux involontaires : ce qui rend un regard vivant.
      saccade = { x: (Math.random() - 0.5) * 0.25, y: (Math.random() - 0.5) * 0.15 };
      prochaineSaccade = t + 0.8 + Math.random() * 2.2;
    }

    // La tête suit le pointeur, les yeux un peu plus qu'elle.
    const balancement = animer ? Math.sin(t * 0.7) * 0.03 : 0;
    const hochement = animer ? Math.sin(t * 6.5) * 0.035 * animation : 0;
    tete.rotation.set(-regard.y * 0.22 + hochement, regard.x * 0.4 + balancement, Math.sin(t * 0.5) * 0.02 * Number(animer));
    for (const oeil of yeux) oeil.rotation.set(-(regard.y * 0.25 + saccade.y), regard.x * 0.35 + saccade.x, 0);

    // Sourcils qui se lèvent un peu quand il parle.
    const levee = 0.025 * animation * (0.6 + 0.4 * Math.sin(t * 2.3));
    for (const s of sourcils) s.position.y = 0.06 + levee;

    if (animer) {
      buste.position.y = Math.sin(t * 1.6) * 0.02; // respiration
      if (t > prochainClignement) prochainClignement = t + 2.5 + Math.random() * 3.5;
      const reste = prochainClignement - t;
      const ferme = reste < 0.14 ? Math.sin((reste / 0.14) * Math.PI) : 0;
      for (const p of paupieres) p.rotation.x = -0.42 + ferme * 2.0;
    }

    // Mâchoire : la lèvre inférieure et le bouc descendent, l'intérieur s'ouvre.
    interieur.scale.y = 0.15 + bouche * 0.75;
    interieur.position.y = -0.505 - bouche * 0.03;
    levreBas.position.y = -0.535 - bouche * 0.065;
    bouc.position.y = -0.68 - bouche * 0.06;

    rendu.render(scene, camera);
    image = requestAnimationFrame(boucle);
  }
  image = requestAnimationFrame(boucle);

  return {
    parler: (o) => {
      ouverture = Math.max(0, Math.min(1, o));
    },
    regarder: (x, y) => {
      cible = { x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) };
    },
    detruire: () => {
      cancelAnimationFrame(image);
      observateur.disconnect();
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          (o.material as Material).dispose();
        }
      });
      rendu.dispose();
    },
  };
}
