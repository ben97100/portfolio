import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Experiences.css";
import { useLanguage } from "../../hooks";
import { EXPERIENCES_DATA, REUNION_CENTER, filterExperiences } from "../../data";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const MARKER_SVG = `<div class="marker-pin"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C7.58 0 4 3.58 4 8c0 5.25 8 13 8 13s8-7.75 8-13c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/></svg></div>`;

const createMarkerIcon = (type) =>
  new L.DivIcon({
    className: `custom-marker custom-marker--${type}`,
    html: MARKER_SVG,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -42],
  });

const ICONS = {
  stage: createMarkerIcon("stage"),
  dj: createMarkerIcon("dj"),
};

function FilterButtons({ filter, setFilter, t }) {
  const filters = [
    { id: "all", label: t.experiences.filterAll, type: null },
    { id: "stage", label: t.experiences.filterStages, type: "stage" },
    { id: "dj", label: t.experiences.filterDJ, type: "dj" },
  ];

  return (
    <div className="experiences__filters">
      {filters.map((f) => (
        <button
          key={f.id}
          className={`filter-btn ${f.type ? `filter-btn--${f.type}` : ""} ${filter === f.id ? "active" : ""}`}
          onClick={() => setFilter(f.id)}
        >
          {f.type && <span className={`filter-dot filter-dot--${f.type}`} />}
          {f.label}
        </button>
      ))}
    </div>
  );
}

function ExperienceCard({ exp, isActive, onClick, lang, t }) {
  const typeLabel = exp.type === "stage" ? t.experiences.stage : t.experiences.dj;
  const icon = exp.type === "stage" ? "💼" : "🎵";

  return (
    <article
      className={`exp-card ${isActive ? "exp-card--active" : ""}`}
      onClick={onClick}
    >
      <div className="exp-card__header">
        <span className={`exp-badge exp-badge--${exp.type}`}>
          {icon} {typeLabel}
        </span>
        <span className="exp-date">{exp.date}</span>
      </div>
      <h3 className="exp-card__title">{exp.title[lang]}</h3>
      <p className="exp-card__company">{exp.company}</p>
      <p className="exp-card__location">📍 {exp.location}</p>
      <p className="exp-card__desc">{exp.description[lang]}</p>
      <div className="exp-card__skills">
        {exp.skills.map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </article>
  );
}

function ExperienceMap({ experiences, setSelectedExp, lang, t }) {
  return (
    <div className="experiences__map">
      <MapContainer
        center={REUNION_CENTER}
        zoom={10}
        scrollWheelZoom={false}
        className="leaflet-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {experiences.map((exp) => (
          <Marker
            key={exp.id}
            position={exp.coords}
            icon={ICONS[exp.type]}
            eventHandlers={{ click: () => setSelectedExp(exp) }}
          >
            <Popup>
              <div className="map-popup">
                <span className={`popup-badge popup-badge--${exp.type}`}>
                  {exp.type === "stage" ? t.experiences.stage : t.experiences.dj}
                </span>
                <h4>{exp.title[lang]}</h4>
                <p className="popup-company">{exp.company}</p>
                <p className="popup-date">{exp.date}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default function Experiences() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [selectedExp, setSelectedExp] = useState(null);

  const experiences = filterExperiences(EXPERIENCES_DATA, filter);

  return (
    <section id="experiences" className="experiences">
      <div className="experiences__header">
        <p className="section__eyebrow">{t.experiences.eyebrow}</p>
        <h2 className="section__title">{t.experiences.title}</h2>
        <p className="section__subtitle">{t.experiences.subtitle}</p>
        <FilterButtons filter={filter} setFilter={setFilter} t={t} />
      </div>

      <div className="experiences__content">
        <ExperienceMap
          experiences={experiences}
          setSelectedExp={setSelectedExp}
          lang={lang}
          t={t}
        />
        <div className="experiences__list">
          {experiences.map((exp) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              isActive={selectedExp?.id === exp.id}
              onClick={() => setSelectedExp(exp)}
              lang={lang}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
