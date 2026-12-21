// Buste 3D stylisé de Benoît, construit avec des formes simples de Three.js (aucun modèle téléchargé).
// Traits repris de sa photo : cheveux bruns courts dégradés sur les côtés, fine moustache et petit bouc,
// polo en maille couleur taupe. Ce module n'est chargé qu'à l'affichage de l'avatar.
import {
  AmbientLight, CapsuleGeometry, Color, CylinderGeometry, DirectionalLight, Group, Mesh, MeshStandardMaterial,
  PerspectiveCamera, Scene, SphereGeometry, TorusGeometry, WebGLRenderer, type Object3D,
} from 'three';

export interface Avatar {
  /** Ouverture de la bouche, de 0 (fermée) à 1. */
  parler: (ouverture: number) => void;
  /** Direction du regard, de -1 à 1 sur chaque axe. */
  regarder: (x: number, y: number) => void;
  detruire: () => void;
}

const PEAU = new Color('#d9a27f');
const CHEVEUX = new Color('#1f1712');
const POLO = new Color('#8a8070');

const mat = (couleur: Color | string, rugosite = 0.7) => new MeshStandardMaterial({ color: couleur, roughness: rugosite, metalness: 0 });

function place<T extends Object3D>(objet: T, x: number, y: number, z: number): T {
  objet.position.set(x, y, z);
  return objet;
}

export function creerAvatar(canvas: HTMLCanvasElement, animer: boolean): Avatar {
  const rendu = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(27, 1, 0.1, 50);
  camera.position.set(0, -0.05, 6.2);

  scene.add(new AmbientLight('#fff4e6', 1.4));
  const cle = new DirectionalLight('#ffffff', 2.2);
  cle.position.set(2.5, 3, 4);
  scene.add(cle);
  const contre = new DirectionalLight('#ff3b1f', 1.1); // liseré rouge d'alerte, la couleur du site
  contre.position.set(-3, 1.5, -2);
  scene.add(contre);

  const buste = new Group();
  scene.add(buste);

  // Torse et polo : une capsule large, un col en anneau et une patte de boutonnage.
  const torse = place(new Mesh(new CapsuleGeometry(1.05, 0.7, 8, 24), mat(POLO, 0.95)), 0, -1.75, 0);
  torse.scale.set(1.25, 1, 0.75);
  buste.add(torse);
  const col = place(new Mesh(new TorusGeometry(0.42, 0.1, 10, 32), mat('#7b7163', 0.95)), 0, -0.82, 0.05);
  col.rotation.x = Math.PI / 2.3;
  buste.add(col);
  buste.add(place(new Mesh(new CylinderGeometry(0.06, 0.06, 0.5, 8), mat('#6f6659')), 0, -1.12, 0.62));
  buste.add(place(new Mesh(new CylinderGeometry(0.3, 0.34, 0.55, 20), mat(PEAU)), 0, -0.62, 0));

  // Tête : un visage rond, légèrement plus large que haut.
  const tete = new Group();
  tete.position.set(0, 0.25, 0);
  buste.add(tete);
  const visage = new Mesh(new SphereGeometry(0.78, 40, 32), mat(PEAU, 0.6));
  visage.scale.set(1, 1.08, 0.96);
  tete.add(visage);

  // Cheveux : dessus fourni avec une mèche vers l'avant, côtés et arrière rasés (dégradé), front dégagé.
  const dessus = new Mesh(new SphereGeometry(0.805, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2.9), mat(CHEVEUX, 0.95));
  dessus.scale.set(1.02, 1.1, 1.03);
  tete.add(dessus);
  const meche = place(new Mesh(new SphereGeometry(0.5, 32, 16), mat(CHEVEUX, 0.95)), 0, 0.68, 0.12);
  meche.scale.set(1.1, 0.3, 0.9);
  tete.add(meche);
  // Côtés et arrière seulement (on évite le front : φ = π/2 correspond à l'avant du visage).
  const cotes = new Mesh(new SphereGeometry(0.792, 48, 24, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, Math.PI / 3.2, Math.PI / 4.2), mat('#4a3b31', 1));
  cotes.scale.set(1.01, 1.08, 1);
  tete.add(cotes);

  // Oreilles.
  for (const cote of [-1, 1]) tete.add(place(new Mesh(new SphereGeometry(0.15, 16, 12), mat(PEAU)), cote * 0.78, -0.02, -0.05));

  // Yeux, pupilles et sourcils.
  const pupilles: Mesh[] = [];
  const paupieres: Mesh[] = [];
  for (const cote of [-1, 1]) {
    tete.add(place(new Mesh(new SphereGeometry(0.11, 20, 16), mat('#f4efe6', 0.3)), cote * 0.27, 0.08, 0.66));
    const pupille = place(new Mesh(new SphereGeometry(0.06, 16, 12), mat('#2a1d14', 0.2)), cote * 0.27, 0.08, 0.76);
    pupilles.push(pupille);
    tete.add(pupille);
    const paupiere = place(new Mesh(new SphereGeometry(0.118, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat(PEAU)), cote * 0.27, 0.08, 0.66);
    paupiere.scale.y = 0.05;
    paupieres.push(paupiere);
    tete.add(paupiere);
    const sourcil = place(new Mesh(new CapsuleGeometry(0.03, 0.18, 4, 8), mat(CHEVEUX)), cote * 0.28, 0.27, 0.7);
    sourcil.rotation.z = Math.PI / 2 + cote * 0.12;
    tete.add(sourcil);
  }

  // Nez, fine moustache, bouche et petit bouc.
  tete.add(place(new Mesh(new SphereGeometry(0.09, 16, 12), mat('#cf9473')), 0, -0.1, 0.78));
  const moustache = place(new Mesh(new CapsuleGeometry(0.025, 0.24, 4, 8), mat('#3a2a20', 1)), 0, -0.27, 0.73);
  moustache.rotation.z = Math.PI / 2;
  tete.add(moustache);
  const bouche = place(new Mesh(new SphereGeometry(0.11, 20, 12), mat('#7a3a33', 0.5)), 0, -0.4, 0.7);
  bouche.scale.set(1.3, 0.12, 0.5);
  tete.add(bouche);
  // Petit bouc : une touche aplatie sous la lèvre.
  const bouc = place(new Mesh(new SphereGeometry(0.07, 12, 10), mat('#3a2a20', 1)), 0, -0.55, 0.66);
  bouc.scale.set(1.5, 0.6, 0.45);
  tete.add(bouc);

  let ouverture = 0;
  let cible = { x: 0, y: 0 };
  let regard = { x: 0, y: 0 };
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
    regard = { x: regard.x + (cible.x - regard.x) * 0.08, y: regard.y + (cible.y - regard.y) * 0.08 };
    tete.rotation.y = regard.x * 0.45;
    tete.rotation.x = -regard.y * 0.25;
    for (const p of pupilles) p.position.y = 0.08 + regard.y * 0.02;
    if (animer) {
      buste.position.y = Math.sin(t * 1.6) * 0.025; // respiration
      if (t > prochainClignement) prochainClignement = t + 2.5 + Math.random() * 3;
      const ferme = prochainClignement - t < 0.12;
      for (const p of paupieres) p.scale.y = ferme ? 1 : 0.05;
    }
    bouche.scale.y = 0.12 + ouverture * 0.9;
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
          (o.material as MeshStandardMaterial).dispose();
        }
      });
      rendu.dispose();
    },
  };
}
