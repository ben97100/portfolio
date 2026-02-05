import { useState, useEffect, useRef } from "react";
import { useLanguage } from "../../hooks";
import {
  SKILLS_DATA,
  SKILL_CATEGORIES,
  getFilteredSkills,
  getSkillLevel,
  getSkillColor,
} from "../../data";
import "./Skills.css";

function SkillCard({ skill, isVisible, index, lang }) {
  return (
    <div
      className={`skill-card ${isVisible ? "visible" : ""}`}
      style={{ "--delay": `${index * 0.1}s` }}
    >
      <div className="skill-header">
        <span className="skill-icon">{skill.icon}</span>
        <div className="skill-info">
          <h3 className="skill-name">{skill.name}</h3>
          <span
            className="skill-level-badge"
            style={{ "--badge-color": getSkillColor(skill.level) }}
          >
            {getSkillLevel(skill.level)[lang]}
          </span>
        </div>
        <span className="skill-percentage">{skill.level}%</span>
      </div>
      <div className="skill-bar-container" data-skill={skill.name}>
        <div
          className="skill-bar"
          style={{
            "--width": isVisible ? `${skill.level}%` : "0%",
            "--color": getSkillColor(skill.level),
          }}
        >
          <div className="skill-bar-glow" />
        </div>
      </div>
    </div>
  );
}

function StatsSection({ lang }) {
  const allSkills = Object.values(SKILLS_DATA).flat();
  const masteredCount = allSkills.filter((s) => s.level >= 80).length;

  return (
    <div className="skills-stats">
      <div className="stat-card">
        <span className="stat-number">{allSkills.length}</span>
        <span className="stat-label">{lang === "FR" ? "Compétences" : "Skills"}</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">{masteredCount}</span>
        <span className="stat-label">{lang === "FR" ? "Maîtrisées" : "Mastered"}</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">4</span>
        <span className="stat-label">{lang === "FR" ? "Domaines" : "Domains"}</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">∞</span>
        <span className="stat-label">{lang === "FR" ? "Curiosité" : "Curiosity"}</span>
      </div>
    </div>
  );
}

export default function Skills() {
  const { lang, t } = useLanguage();
  const [visibleSkills, setVisibleSkills] = useState(new Set());
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillName = entry.target.dataset.skill;
            setTimeout(() => {
              setVisibleSkills((prev) => new Set([...prev, skillName]));
            }, Math.random() * 300);
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillBars = document.querySelectorAll(".skill-bar-container");
    skillBars.forEach((bar) => observer.observe(bar));

    return () => observer.disconnect();
  }, [activeCategory]);

  const skills = getFilteredSkills(activeCategory);

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="skills-container">
        <div className="skills-header">
          <h2 className="skills-title">
            <span className="title-icon">💪</span>
            {t.skills?.title || "Skills"}
          </h2>
          <p className="skills-subtitle">{t.skills?.subtitle || ""}</p>
        </div>

        <div className="skills-categories">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`category-btn ${activeCategory === cat.id ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-label">{cat.label[lang]}</span>
            </button>
          ))}
        </div>

        <div className="skills-grid" key={activeCategory}>
          {skills.map((skill, index) => (
            <SkillCard
              key={`${skill.category}-${skill.name}`}
              skill={skill}
              isVisible={visibleSkills.has(skill.name)}
              index={index}
              lang={lang}
            />
          ))}
        </div>

        <StatsSection lang={lang} />
      </div>
    </section>
  );
}
