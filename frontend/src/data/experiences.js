export const EXPERIENCES_DATA = [
  {
    id: 1,
    type: "stage",
    title: { FR: "Stage Développeur Web", EN: "Web Developer Internship" },
    company: "TechStartup Réunion",
    location: "Saint-Denis",
    coords: [-20.8789, 55.4481],
    date: "2024",
    description: {
      FR: "Développement full-stack React/Node.js",
      EN: "Full-stack development with React/Node.js",
    },
    skills: ["React", "Node.js", "Express"],
  },
  {
    id: 2,
    type: "stage",
    title: { FR: "Stage Front-End", EN: "Front-End Internship" },
    company: "AgenceWeb974",
    location: "Saint-Pierre",
    coords: [-21.3393, 55.4781],
    date: "2023",
    description: {
      FR: "Intégration et développement d'interfaces",
      EN: "Integration and interface development",
    },
    skills: ["HTML/CSS", "JavaScript", "Figma"],
  },
  {
    id: 3,
    type: "dj",
    title: { FR: "DJ Set - Festival", EN: "DJ Set - Festival" },
    company: "Sakifo Festival",
    location: "Saint-Pierre",
    coords: [-21.3293, 55.4681],
    date: "2024",
    description: {
      FR: "Set Shatta/Afro devant 2000 personnes",
      EN: "Shatta/Afro set in front of 2000 people",
    },
    skills: ["Shatta", "Afrobeats", "Dancehall"],
  },
  {
    id: 4,
    type: "dj",
    title: { FR: "Résidence Club", EN: "Club Residency" },
    company: "Le Moca Club",
    location: "Saint-Gilles",
    coords: [-21.0728, 55.2233],
    date: "2023-2024",
    description: {
      FR: "DJ résident tous les vendredis",
      EN: "Resident DJ every Friday",
    },
    skills: ["Mix Live", "Afro", "Kompa"],
  },
  {
    id: 5,
    type: "stage",
    title: { FR: "Projet Epitech", EN: "Epitech Project" },
    company: "Epitech Réunion",
    location: "Saint-André",
    coords: [-20.9631, 55.6547],
    date: "2025",
    description: {
      FR: "Projet de fin d'année - Portfolio",
      EN: "Final year project - Portfolio",
    },
    skills: ["React", "Express", "Docker"],
  },
];

export const REUNION_CENTER = [-21.1151, 55.5364];

export const filterExperiences = (experiences, filter) => {
  if (filter === "all") return experiences;
  return experiences.filter((exp) => exp.type === filter);
};
