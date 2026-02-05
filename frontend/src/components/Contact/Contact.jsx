import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../../hooks";
import { CONTACT_LABELS, SOCIAL_LINKS, INITIAL_FORM_STATE } from "../../data";
import "./Contact.css";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_e9hp329";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_3z9o2bg";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "7TvOwftFqTyYp3pgp";

const SOCIAL_ICONS = {
  github: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  email: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
};

function FormGroup({ name, type, value, onChange, onFocus, onBlur, placeholder, label, focused, required }) {
  const isFilled = value?.length > 0;
  const isFocused = focused === name;
  const className = `form-group ${isFocused ? "focused" : ""} ${isFilled ? "filled" : ""}`;

  const inputProps = {
    id: name,
    name,
    value,
    onChange,
    onFocus: () => onFocus(name),
    onBlur: () => onBlur(null),
    placeholder,
    required,
  };

  return (
    <div className={className}>
      <label htmlFor={name}>{label}</label>
      {type === "textarea" ? (
        <textarea {...inputProps} rows={5} />
      ) : (
        <input {...inputProps} type={type} />
      )}
      <div className="form-group__line" />
    </div>
  );
}

function SubjectSelector({ subjects, value, onChange }) {
  return (
    <div className="form-group">
      <div className="subject-options">
        {Object.entries(subjects).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`subject-btn ${value === key ? "active" : ""}`}
            onClick={() => onChange(key)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SubmitButton({ status, labels }) {
  const content = {
    sending: <><span className="spinner" />{labels.sending}</>,
    success: labels.success,
    error: labels.error,
    default: <><span className="send-icon">📨</span>{labels.send}</>,
  };

  return (
    <button type="submit" className={`submit-btn ${status || ""}`} disabled={status === "sending"}>
      {content[status] || content.default}
    </button>
  );
}

function StatusMessage({ status, labels }) {
  if (status === "success") return <p className="status-message success">{labels.successSub}</p>;
  if (status === "error") return <p className="status-message error">{labels.errorSub}</p>;
  return null;
}

function AvailabilityCard({ title, items }) {
  return (
    <div className="info-card">
      <h3 className="info-card__title">
        <span className="info-icon">✨</span>
        {title}
      </h3>
      <ul className="availability-list">
        {items.map((item, i) => (
          <li key={i}>
            <span className="check">✓</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialCard({ title }) {
  return (
    <div className="info-card">
      <h3 className="info-card__title">
        <span className="info-icon">🔗</span>
        {title}
      </h3>
      <div className="social-links">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target={link.id !== "email" ? "_blank" : undefined}
            rel={link.id !== "email" ? "noopener noreferrer" : undefined}
            className={`social-link social-link--${link.id}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d={SOCIAL_ICONS[link.id]} />
            </svg>
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function LocationCard() {
  return (
    <div className="info-card info-card--location">
      <div className="location-icon">📍</div>
      <div className="location-text">
        <span className="location-city">Île de La Réunion</span>
        <span className="location-country">France 🇫🇷</span>
      </div>
    </div>
  );
}

export default function Contact() {
  const { lang } = useLanguage();
  const formRef = useRef();
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [status, setStatus] = useState(null);
  const [focusedField, setFocusedField] = useState(null);

  const t = CONTACT_LABELS[lang];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubjectChange = (subject) => setFormData({ ...formData, subject });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setFormData(INITIAL_FORM_STATE);
    } catch {
      setStatus("error");
    }

    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__bg">
        <div className="contact__gradient" />
        <div className="contact__grid" />
      </div>

      <div className="contact__container">
        <div className="contact__header">
          <p className="section__eyebrow">{t.eyebrow}</p>
          <h2 className="section__title">{t.title}</h2>
          <p className="section__subtitle">{t.subtitle}</p>
        </div>

        <div className="contact__content">
          <form ref={formRef} className="contact__form" onSubmit={handleSubmit}>
            <FormGroup
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              onFocus={setFocusedField}
              onBlur={setFocusedField}
              placeholder={t.namePlaceholder}
              label={t.name}
              focused={focusedField}
              required
            />
            <FormGroup
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={setFocusedField}
              onBlur={setFocusedField}
              placeholder={t.emailPlaceholder}
              label={t.email}
              focused={focusedField}
              required
            />
            <SubjectSelector
              subjects={t.subjects}
              value={formData.subject}
              onChange={handleSubjectChange}
            />
            <FormGroup
              name="message"
              type="textarea"
              value={formData.message}
              onChange={handleChange}
              onFocus={setFocusedField}
              onBlur={setFocusedField}
              placeholder={t.messagePlaceholder}
              label={t.message}
              focused={focusedField}
              required
            />
            <SubmitButton status={status} labels={t} />
            <StatusMessage status={status} labels={t} />
          </form>

          <div className="contact__info">
            <AvailabilityCard title={t.available} items={t.availableItems} />
            <SocialCard title={t.socials} />
            <LocationCard />
          </div>
        </div>
      </div>

      <footer className="contact__footer">
        <p>© 2025 DJ BEN • Made with 💜 in La Réunion</p>
      </footer>
    </section>
  );
}
