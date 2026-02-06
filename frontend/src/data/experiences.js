export const EXPERIENCES_DATA = [
  {
    id: 1,
    type: "stage",
    title: { FR: "Agent d'accueil CCAS", EN: "CCAS Reception Agent" },
    company: "CCAS La Cressonnière",
    location: "Saint-André",
    coords: [-20.9631, 55.6547],
    date: "2024",
    description: {
      FR: "Accueil du public et accompagnement administratif",
      EN: "Public reception and administrative support",
    },
    skills: ["Accueil", "Administratif", "Social"],
  },
  {
    id: 2,
    type: "dj",
    title: { FR: "DJ Set - Camping", EN: "DJ Set - Camping" },
    company: "Camping de Saint-Gilles",
    location: "Saint-Gilles",
    coords: [-21.0728, 55.2233],
    date: "2024",
    description: {
      FR: "Animation musicale soirée camping",
      EN: "Camping party musical entertainment",
    },
    skills: ["Mix Live", "Afro", "Shatta"],
  },
  {
    id: 3,
    type: "dj",
    title: { FR: "DJ Set - Les Hauts", EN: "DJ Set - Highlands" },
    company: "Soirée privée",
    location: "Hauts de Dioré",
    coords: [-21.0100, 55.5200],
    date: "2024",
    description: {
      FR: "Set dans les hauts de Dioré",
      EN: "Set in the Dioré highlands",
    },
    skills: ["Mix Live", "Dancehall", "Kompa"],
  },
  {
    id: 4,
    type: "dj",
    title: { FR: "DJ Set - Champ de Foire", EN: "DJ Set - Fairground" },
    company: "Champ de Foire",
    location: "Bras-Panon",
    coords: [-21.0000, 55.6833],
    date: "2024",
    description: {
      FR: "Animation au champ de foire de Bras-Panon",
      EN: "Entertainment at Bras-Panon fairground",
    },
    skills: ["Shatta", "Afrobeats", "Mix Live"],
  },
  {
    id: 5,
    type: "dj",
    title: { FR: "DJ Set - Petit Stade", EN: "DJ Set - Small Stadium" },
    company: "Petit Stade de l'Est",
    location: "Saint-André",
    coords: [-20.9531, 55.6447],
    date: "2024",
    description: {
      FR: "Animation au petit stade de l'Est",
      EN: "Entertainment at the small eastern stadium",
    },
    skills: ["Mix Live", "Afro", "Dancehall"],
  },
];

export const REUNION_CENTER = [-21.1151, 55.5364];

export const filterExperiences = (experiences, filter) => {
  if (filter === "all") return experiences;
  return experiences.filter((exp) => exp.type === filter);
};
