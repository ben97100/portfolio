import { useLanguage } from "../../hooks";
import "./Hero.css";

const PARTICLES_COUNT = 20;
const TECH_CHIPS = ["React", "Node.js", "Leaflet Map", "DJ Shatta"];
const STATS = [
  { value: "3+", key: "xp" },
  { value: "10+", key: "projects" },
  { value: "50+", key: "events" },
];

function Particles() {
  return (
    <div className="hero__particles" aria-hidden="true">
      {Array.from({ length: PARTICLES_COUNT }, (_, i) => (
        <span key={i} className="particle" />
      ))}
    </div>
  );
}

function HeroStats({ stats, t }) {
  return (
    <div className="hero__stats">
      {stats.map((stat, i) => (
        <div key={stat.key}>
          {i > 0 && <div className="stat__divider" />}
          <div className="stat">
            <span className="stat__number">{stat.value}</span>
            <span className="stat__label">{t.hero.stats[stat.key]}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function HeroCard({ nowPlaying }) {
  return (
    <div className="hero__visual" aria-hidden="true">
      <div className="hero__card">
        <div className="hero__glow" />
        <div className="hero__avatar">
          <span className="avatar__text">DJ</span>
        </div>
        <div className="hero__mini">
          <div className="mini__row">
            <span className="dot" />
            <span className="mini__text">{nowPlaying}</span>
          </div>
          <div className="mini__bar" />
        </div>
      </div>
    </div>
  );
}

function ScrollIndicator({ text }) {
  return (
    <a href="#experiences" className="hero__scroll" aria-label="Scroll">
      <span className="scroll__mouse">
        <span className="scroll__wheel" />
      </span>
      <span className="scroll__text">{text}</span>
    </a>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero">
      <Particles />

      <div className="hero__content">
        <p className="hero__eyebrow">{t.hero.eyebrow}</p>

        <h1 className="hero__title">
          {t.hero.title}
          <br />
          {t.hero.titleBr}
        </h1>

        <p className="hero__subtitle">{t.hero.subtitle}</p>

        <div className="hero__actions">
          <a className="btn btn--solid" href="#projects">
            {t.hero.ctaProjects}
          </a>
          <a className="btn btn--ghost" href="#contact">
            {t.hero.ctaContact}
          </a>
        </div>

        <div className="hero__chips">
          {TECH_CHIPS.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>

        <HeroStats stats={STATS} t={t} />
      </div>

      <HeroCard nowPlaying={t.hero.nowPlaying} />
      <ScrollIndicator text={t.hero.scroll} />
    </section>
  );
}
