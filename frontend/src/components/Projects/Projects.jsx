import { useState, useEffect, useRef, useCallback } from "react";
import { useLanguage } from "../../hooks";
import { QUESTS_DATA, getLevelInfo } from "../../data";
import "./Projects.css";

const FLOATING_PIXEL_STYLES = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 5) % 100}%`,
  animationDelay: `${(i * 0.25) % 5}s`,
  animationDuration: `${3 + (i % 4)}s`,
}));

const DIFFICULTY_COLORS = {
  common: "#9ca3af",
  rare: "#3b82f6",
  epic: "#8b5cf6",
  legendary: "#f59e0b",
};

const LABELS = {
  FR: {
    eyebrow: "Zone de Quêtes",
    title: "Mes Projets",
    subtitle: "Sélectionne une quête pour voir les détails",
    difficulty: { common: "Commun", rare: "Rare", epic: "Épique", legendary: "Légendaire" },
    status: { completed: "✓ Terminée", "in-progress": "⚔ En cours", locked: "🔒 Verrouillée" },
    stats: { xp: "XP Total", quests: "Quêtes", achievements: "Succès" },
    claim: "Récupérer XP",
    claimed: "XP Récupérés",
    unlocked: "Compétences Débloquées",
    noAchievements: "Récupère des XP pour débloquer !",
    levelUp: "Félicitations ! Tu as atteint le niveau",
    continue: "Continue",
  },
  EN: {
    eyebrow: "Quest Zone",
    title: "My Projects",
    subtitle: "Select a quest to see details",
    difficulty: { common: "Common", rare: "Rare", epic: "Epic", legendary: "Legendary" },
    status: { completed: "✓ Completed", "in-progress": "⚔ In Progress", locked: "🔒 Locked" },
    stats: { xp: "Total XP", quests: "Quests", achievements: "Achievements" },
    claim: "Claim XP",
    claimed: "XP Claimed",
    unlocked: "Unlocked Skills",
    noAchievements: "Claim XP to unlock!",
    levelUp: "Congratulations! You reached level",
    continue: "Continue",
  },
};

function CharacterSprite({ direction, isWalking, isTalking }) {
  return (
    <div className={`character ${isWalking ? "walking" : ""} ${isTalking ? "talking" : ""}`}>
      <div className="character__shadow" />
      <div className={`character__body direction--${direction}`}>
        <div className="character__head">
          <div className="character__hair" />
          <div className="character__face">
            <div className="character__eyes">
              <span className="eye left" />
              <span className="eye right" />
            </div>
            <div className="character__mouth" />
          </div>
          {isTalking && <div className="character__speech">...</div>}
        </div>
        <div className="character__torso">
          <div className="character__arm left" />
          <div className="character__arm right" />
        </div>
        <div className="character__legs">
          <div className="character__leg left" />
          <div className="character__leg right" />
        </div>
      </div>
    </div>
  );
}

function XPBar({ current, max, level, isLevelingUp }) {
  const percentage = Math.min((current / max) * 100, 100);
  return (
    <div className={`xp-bar ${isLevelingUp ? "xp-bar--levelup" : ""}`}>
      <div className="xp-bar__level">
        <span className={`level-icon ${isLevelingUp ? "level-icon--pulse" : ""}`}>⭐</span>
        <span>LVL {level}</span>
      </div>
      <div className="xp-bar__track">
        <div className="xp-bar__fill" style={{ width: `${percentage}%` }} />
        <div className="xp-bar__glow" style={{ width: `${percentage}%` }} />
        <div className="xp-bar__particles">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="xp-particle" style={{ left: `${percentage}%`, animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
      </div>
      <div className="xp-bar__text">{current} / {max} XP</div>
    </div>
  );
}

function DialogBox({ text, speaker, onComplete }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText("");
    setIsComplete(false);
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="dialog-box" onClick={isComplete ? onComplete : undefined}>
      <div className="dialog-box__portrait">
        <CharacterSprite direction="down" isWalking={false} isTalking={!isComplete} />
      </div>
      <div className="dialog-box__content">
        <div className="dialog-box__speaker">{speaker}</div>
        <div className="dialog-box__text">
          {displayedText}
          {!isComplete && <span className="dialog-cursor">▌</span>}
        </div>
        {isComplete && (
          <div className="dialog-box__prompt">
            <span className="blink">▼</span> Click to continue
          </div>
        )}
      </div>
    </div>
  );
}

function QuestCard({ quest, lang, t, onSelect, isSelected, onClaim, isClaimed }) {
  return (
    <article
      className={`quest-card quest-card--${quest.difficulty} quest-card--${quest.status} ${isSelected ? "quest-card--selected" : ""} ${isClaimed ? "quest-card--claimed" : ""}`}
      onClick={() => quest.status !== "locked" && onSelect(quest)}
      style={{ "--diff-color": DIFFICULTY_COLORS[quest.difficulty] }}
    >
      <div className="quest-card__glow" />
      <div className="quest-card__scanlines" />
      
      <div className="quest-card__header">
        <span className="quest-card__icon">{quest.image}</span>
        <div className="quest-card__badges">
          <span className={`difficulty-badge difficulty-badge--${quest.difficulty}`}>
            {t.difficulty[quest.difficulty]}
          </span>
          <span className="xp-badge">+{quest.xp} XP</span>
        </div>
      </div>

      <h3 className="quest-card__title">{quest.title[lang]}</h3>
      
      <div className="quest-card__progress">
        <div className="progress-bar">
          <div className="progress-bar__fill" style={{ width: `${quest.progress}%` }} />
        </div>
        <span className="progress-text">{quest.progress}%</span>
      </div>

      <div className="quest-card__status">{t.status[quest.status]}</div>

      <div className="quest-card__tech">
        {quest.tech.slice(0, 3).map((tech) => (
          <span key={tech} className="tech-tag">{tech}</span>
        ))}
      </div>

      {quest.status === "completed" && !isClaimed && (
        <button className="quest-card__claim-btn" onClick={(e) => { e.stopPropagation(); onClaim(quest); }}>
          <span className="claim-icon">🎁</span>
          {t.claim}
        </button>
      )}

      {isClaimed && <div className="quest-card__claimed-badge">✓ {t.claimed}</div>}

      {quest.status === "locked" && (
        <div className="quest-card__lock-overlay">
          <span className="lock-icon">🔒</span>
        </div>
      )}
    </article>
  );
}

function PlayerStats({ t, totalXP, completedQuests, achievements }) {
  const stats = [
    { icon: "⚡", value: totalXP, label: t.stats.xp },
    { icon: "📜", value: completedQuests, label: t.stats.quests },
    { icon: "🏆", value: achievements, label: t.stats.achievements },
  ];

  return (
    <div className="player-stats">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-item">
          <span className="stat-icon">{stat.icon}</span>
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

function LevelUpModal({ level, t, onClose }) {
  return (
    <div className="levelup-modal" onClick={onClose}>
      <div className="levelup-modal__content">
        <div className="levelup-modal__stars">✨ ⭐ ✨</div>
        <h2 className="levelup-modal__title">LEVEL UP!</h2>
        <div className="levelup-modal__level">{level}</div>
        <p className="levelup-modal__text">{t.levelUp} {level}!</p>
        <button className="levelup-modal__btn">{t.continue}</button>
      </div>
    </div>
  );
}

function useXPSystem() {
  const [totalXP, setTotalXP] = useState(() => {
    const saved = localStorage.getItem("djben-xp");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [claimedQuests, setClaimedQuests] = useState(() => {
    const saved = localStorage.getItem("djben-claimed");
    return saved ? JSON.parse(saved) : [];
  });
  const [floatingXP, setFloatingXP] = useState([]);
  const [isLevelingUp, setIsLevelingUp] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [newLevel, setNewLevel] = useState(1);

  useEffect(() => { localStorage.setItem("djben-xp", totalXP.toString()); }, [totalXP]);
  useEffect(() => { localStorage.setItem("djben-claimed", JSON.stringify(claimedQuests)); }, [claimedQuests]);

  const handleClaimXP = useCallback((quest) => {
    if (claimedQuests.includes(quest.id)) return;

    const previousLevel = getLevelInfo(totalXP).level;
    
    const id = Date.now();
    setFloatingXP((prev) => [...prev, { id, xp: quest.xp, x: Math.random() * 60 + 20 }]);
    setTimeout(() => setFloatingXP((prev) => prev.filter((f) => f.id !== id)), 2000);

    const newTotalXP = totalXP + quest.xp;
    setTotalXP(newTotalXP);
    setClaimedQuests((prev) => [...prev, quest.id]);

    const newLevelInfo = getLevelInfo(newTotalXP);
    if (newLevelInfo.level > previousLevel) {
      setIsLevelingUp(true);
      setNewLevel(newLevelInfo.level);
      setTimeout(() => {
        setShowLevelUpModal(true);
        setIsLevelingUp(false);
      }, 500);
    }
  }, [totalXP, claimedQuests]);

  const handleReset = () => {
    setTotalXP(0);
    setClaimedQuests([]);
    localStorage.removeItem("djben-xp");
    localStorage.removeItem("djben-claimed");
  };

  return {
    totalXP,
    claimedQuests,
    floatingXP,
    isLevelingUp,
    showLevelUpModal,
    setShowLevelUpModal,
    newLevel,
    handleClaimXP,
    handleReset,
  };
}

function useCharacterAnimation(sectionRef, characterPos) {
  const [characterDir, setCharacterDir] = useState("down");
  const [isWalking, setIsWalking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const dx = x - characterPos.x;
      const dy = y - characterPos.y;
      setCharacterDir(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
    };

    const section = sectionRef.current;
    section?.addEventListener("mousemove", handleMouseMove);
    return () => section?.removeEventListener("mousemove", handleMouseMove);
  }, [sectionRef, characterPos]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsWalking(true);
      setTimeout(() => setIsWalking(false), 500);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return { characterDir, isWalking };
}

export default function Projects() {
  const { lang } = useLanguage();
  const t = LABELS[lang];
  const sectionRef = useRef(null);
  const [characterPos] = useState({ x: 50, y: 50 });
  
  const [selectedQuest, setSelectedQuest] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogIndex, setDialogIndex] = useState(0);

  const xpSystem = useXPSystem();
  const { characterDir, isWalking } = useCharacterAnimation(sectionRef, characterPos);

  const levelInfo = getLevelInfo(xpSystem.totalXP);
  const allRewards = [...new Set(QUESTS_DATA.flatMap((q) => xpSystem.claimedQuests.includes(q.id) ? q.rewards : []))];

  const getDialogs = (quest) => {
    if (!quest) return [];
    return [
      `${lang === "FR" ? "Quête" : "Quest"}: "${quest.title[lang]}"`,
      quest.description[lang],
      `${lang === "FR" ? "Récompenses" : "Rewards"}: ${quest.rewards.join(", ")}`,
      `Technologies: ${quest.tech.join(", ")}`,
    ];
  };

  const handleQuestSelect = (quest) => {
    setSelectedQuest(quest);
    setDialogIndex(0);
    setShowDialog(true);
  };

  const handleDialogNext = () => {
    const dialogs = getDialogs(selectedQuest);
    if (dialogIndex < dialogs.length - 1) {
      setDialogIndex((prev) => prev + 1);
    } else {
      setShowDialog(false);
      setSelectedQuest(null);
    }
  };

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="projects__scanlines" />
      
      <div className="projects__pixels">
        {FLOATING_PIXEL_STYLES.map((style, i) => (
          <div key={i} className="floating-pixel" style={style} />
        ))}
      </div>

      {xpSystem.floatingXP.map((f) => (
        <div key={f.id} className="floating-xp" style={{ left: `${f.x}%` }}>
          +{f.xp} XP
        </div>
      ))}

      <div className="projects__header">
        <div className="projects__title-area">
          <p className="section__eyebrow pixel-text">{t.eyebrow}</p>
          <h2 className="section__title pixel-title">{t.title}</h2>
          <p className="section__subtitle">{t.subtitle}</p>
        </div>

        <div className="projects__hud">
          <XPBar
            current={levelInfo.xpInCurrentLevel}
            max={levelInfo.xpNeededForLevel}
            level={levelInfo.level}
            isLevelingUp={xpSystem.isLevelingUp}
          />
          <PlayerStats
            t={t}
            totalXP={xpSystem.totalXP}
            completedQuests={xpSystem.claimedQuests.length}
            achievements={allRewards.length}
          />
          <button className="reset-btn" onClick={xpSystem.handleReset} title="Reset XP">🔄</button>
        </div>
      </div>

      <div className="projects__character">
        <CharacterSprite direction={characterDir} isWalking={isWalking} isTalking={showDialog} />
      </div>

      <div className="projects__quests">
        {QUESTS_DATA.map((quest) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            lang={lang}
            t={t}
            onSelect={handleQuestSelect}
            isSelected={selectedQuest?.id === quest.id}
            onClaim={xpSystem.handleClaimXP}
            isClaimed={xpSystem.claimedQuests.includes(quest.id)}
          />
        ))}
      </div>

      <div className="projects__achievements">
        <h3 className="achievements__title">🏆 {t.unlocked}</h3>
        <div className="achievements__list">
          {allRewards.length > 0 ? (
            allRewards.map((reward) => (
              <span key={reward} className="achievement-badge">✓ {reward}</span>
            ))
          ) : (
            <span className="no-achievements">{t.noAchievements}</span>
          )}
        </div>
      </div>

      {showDialog && selectedQuest && (
        <DialogBox
          text={getDialogs(selectedQuest)[dialogIndex]}
          speaker="DJ BEN"
          onComplete={handleDialogNext}
        />
      )}

      {xpSystem.showLevelUpModal && (
        <LevelUpModal level={xpSystem.newLevel} t={t} onClose={() => xpSystem.setShowLevelUpModal(false)} />
      )}
    </section>
  );
}
