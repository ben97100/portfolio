export const SKILLS_DATA = {
  frontend: [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "JavaScript", level: 88, icon: "🟨" },
    { name: "HTML/CSS", level: 95, icon: "🎨" },
    { name: "Next.js", level: 70, icon: "▲" },
  ],
  backend: [
    { name: "Node.js", level: 85, icon: "💚" },
    { name: "Express", level: 82, icon: "🚂" },
    { name: "Python", level: 70, icon: "🐍" },
  ],
  devops: [
    { name: "Docker", level: 72, icon: "🐳" },
    { name: "Git", level: 88, icon: "📦" },
    { name: "Linux", level: 70, icon: "🐧" },
  ],
  audio: [
    { name: "DJing", level: 90, icon: "🎧" },
    { name: "Sound Design", level: 75, icon: "🔊" },
    { name: "Music Production", level: 80, icon: "🎵" },
  ],
};

export const SKILL_CATEGORIES = [
  { id: "all", label: { FR: "Tout", EN: "All" }, icon: "🌟" },
  { id: "frontend", label: { FR: "Frontend", EN: "Frontend" }, icon: "🖥️" },
  { id: "backend", label: { FR: "Backend", EN: "Backend" }, icon: "⚙️" },
  { id: "devops", label: { FR: "DevOps", EN: "DevOps" }, icon: "🛠️" },
  { id: "audio", label: { FR: "Audio / DJ", EN: "Audio / DJ" }, icon: "🎧" },
];

export const getFilteredSkills = (category) => {
  if (category === "all") {
    return Object.entries(SKILLS_DATA).flatMap(([cat, skills]) =>
      skills.map((skill) => ({ ...skill, category: cat }))
    );
  }
  return (SKILLS_DATA[category] || []).map((skill) => ({
    ...skill,
    category,
  }));
};

export const getSkillLevel = (level) => {
  if (level >= 90) return { FR: "Expert", EN: "Expert" };
  if (level >= 75) return { FR: "Avancé", EN: "Advanced" };
  if (level >= 60) return { FR: "Intermédiaire", EN: "Intermediate" };
  return { FR: "Débutant", EN: "Beginner" };
};

export const getSkillColor = (level) => {
  if (level >= 90) return "var(--skill-expert)";
  if (level >= 75) return "var(--skill-advanced)";
  if (level >= 60) return "var(--skill-intermediate)";
  return "var(--skill-beginner)";
};
