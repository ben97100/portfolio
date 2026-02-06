export const QUESTS_DATA = [
  {
    id: 1,
    title: { FR: "Portfolio DJ BEN", EN: "DJ BEN Portfolio" },
    description: {
      FR: "Créer un portfolio interactif avec React, Express et Docker.",
      EN: "Build an interactive portfolio with React, Express and Docker.",
    },
    difficulty: "legendary",
    xp: 500,
    tech: ["React", "Express", "Docker"],
    status: "in-progress",
    progress: 75,
    image: "🎨",
    rewards: ["Full-Stack", "DevOps", "UI/UX"],
  },
  {
    id: 2,
    title: { FR: "My Printf", EN: "My Printf" },
    description: {
      FR: "Recoder printf en C avec gestion des flags et conversions.",
      EN: "Recode printf in C with flags and conversions handling.",
    },
    difficulty: "epic",
    xp: 350,
    tech: ["C", "Variadic", "Makefile"],
    status: "completed",
    progress: 100,
    image: "📝",
    rewards: ["C Mastery", "Parsing"],
  },
  {
    id: 3,
    title: { FR: "API REST Sécurisée", EN: "Secure REST API" },
    description: {
      FR: "Développer une API Node.js avec authentification JWT.",
      EN: "Develop a Node.js API with JWT authentication.",
    },
    difficulty: "epic",
    xp: 350,
    tech: ["Node.js", "JWT", "Zod"],
    status: "completed",
    progress: 100,
    image: "🔐",
    rewards: ["Backend", "Security"],
  },
  {
    id: 4,
    title: { FR: "Bot Discord Musical", EN: "Musical Discord Bot" },
    description: {
      FR: "Bot Discord capable de streamer de la musique.",
      EN: "Discord bot able to stream music.",
    },
    difficulty: "rare",
    xp: 200,
    tech: ["Discord.js", "Node.js", "FFmpeg"],
    status: "completed",
    progress: 100,
    image: "🤖",
    rewards: ["Bot Dev", "Audio"],
  },
  {
    id: 5,
    title: { FR: "Malloc Implementation", EN: "Malloc Implementation" },
    description: {
      FR: "Implémentation de malloc/free/realloc en C.",
      EN: "Implementation of malloc/free/realloc in C.",
    },
    difficulty: "legendary",
    xp: 500,
    tech: ["C", "Memory", "mmap"],
    status: "in-progress",
    progress: 40,
    image: "🧮",
    rewards: ["Memory Management", "Optimization"],
  },
  {
    id: 6,
    title: { FR: "Dashboard Analytics", EN: "Analytics Dashboard" },
    description: {
      FR: "Tableau de bord temps réel pour les stats DJ.",
      EN: "Real-time dashboard for DJ statistics.",
    },
    difficulty: "rare",
    xp: 250,
    tech: ["React", "Chart.js", "WebSocket"],
    status: "completed",
    progress: 100,
    image: "📊",
    rewards: ["Data Viz", "Real-Time"],
  },
];

export const DIFFICULTY_COLORS = {
  legendary: "#ff8000",
  epic: "#a335ee",
  rare: "#0070dd",
  common: "#ffffff",
};

export const getLevelInfo = (totalXP) => {
  const levels = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200, 4000];
  let level = 1;
  for (let i = 1; i < levels.length; i++) {
    if (totalXP >= levels[i]) level = i + 1;
    else break;
  }
  const currentLevelXP = levels[level - 1] || 0;
  const nextLevelXP = levels[level] || levels[levels.length - 1] + 1000;
  return {
    level,
    xpInCurrentLevel: totalXP - currentLevelXP,
    xpNeededForLevel: nextLevelXP - currentLevelXP,
    nextLevelXP,
  };
};
