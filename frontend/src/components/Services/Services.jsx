import { useLanguage } from '../../hooks';
import './Services.css';

const SERVICES = [
  {
    icon: '💻',
    titleFR: 'Développement Web',
    titleEN: 'Web Development',
    descFR: 'Sites vitrines, applications web, e-commerce. React, Node.js, bases de données.',
    descEN: 'Showcase sites, web apps, e-commerce. React, Node.js, databases.',
    features: ['Sites responsifs', 'Applications React', 'API REST', 'Base de données'],
    price: 'À partir de 800€',
  },
  {
    icon: '🎧',
    titleFR: 'Prestation DJ',
    titleEN: 'DJ Services',
    descFR: 'Mariages, anniversaires, événements corporate, festivals. House, Tech-House, Electro.',
    descEN: 'Weddings, birthdays, corporate events, festivals. House, Tech-House, Electro.',
    features: ['4h de mix minimum', 'Matériel inclus', 'Playlist personnalisée', 'Éclairage'],
    price: 'À partir de 400€',
  },
  {
    icon: '🎨',
    titleFR: 'UI/UX Design',
    titleEN: 'UI/UX Design',
    descFR: 'Maquettes, prototypes interactifs, design systems. Figma, Adobe XD.',
    descEN: 'Mockups, interactive prototypes, design systems. Figma, Adobe XD.',
    features: ['Maquettes Figma', 'Prototypes', 'Design System', 'Tests utilisateurs'],
    price: 'À partir de 300€',
  },
  {
    icon: '🚀',
    titleFR: 'Pack Complet',
    titleEN: 'Full Package',
    descFR: 'Site web + Identité visuelle + Prestation DJ pour votre événement.',
    descEN: 'Website + Visual identity + DJ performance for your event.',
    features: ['Site web complet', 'Logo & charte', 'Prestation DJ', 'Support 3 mois'],
    price: 'Sur devis',
  },
];

/**
 * Section Services/Tarifs
 */
const Services = ({ className = '' }) => {
  const { lang } = useLanguage();

  const t = {
    FR: {
      eyebrow: 'Services',
      title: 'Ce que je propose',
      subtitle: 'Des solutions adaptées à vos besoins',
      cta: 'Demander un devis',
    },
    EN: {
      eyebrow: 'Services',
      title: 'What I offer',
      subtitle: 'Solutions tailored to your needs',
      cta: 'Request a quote',
    },
  };

  const content = t[lang] || t.FR;

  return (
    <section id="services" className={`services ${className}`}>
      <div className="services__container">
        <div className="services__header">
          <span className="services__eyebrow">{content.eyebrow}</span>
          <h2 className="services__title">{content.title}</h2>
          <p className="services__subtitle">{content.subtitle}</p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">
                {lang === 'EN' ? service.titleEN : service.titleFR}
              </h3>
              <p className="service-card__desc">
                {lang === 'EN' ? service.descEN : service.descFR}
              </p>
              <ul className="service-card__features">
                {service.features.map((feature, i) => (
                  <li key={i}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="service-card__footer">
                <span className="service-card__price">{service.price}</span>
                <a href="#contact" className="service-card__btn">
                  {content.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
