import { useLanguage } from '../../hooks';
import './About.css';

const SKILLS_HIGHLIGHTS = [
  { icon: '💻', label: 'Full-Stack Dev', desc: 'React, Node.js, Python' },
  { icon: '🎧', label: 'DJ & Producer', desc: 'House, Tech-House, Electro' },
  { icon: '🎨', label: 'UI/UX Design', desc: 'Figma, Adobe XD' },
  { icon: '📱', label: 'Mobile Dev', desc: 'React Native, Flutter' },
];

const TIMELINE = [
  { year: '2024', event: 'Formation Epitech', desc: 'Début du cursus Expert en Technologies de l\'Information' },
  { year: '2022', event: 'Débuts DJ', desc: 'Première performance DJ à La Réunion' },
  { year: '2021', event: 'Autodidacte', desc: 'Apprentissage du développement web' },
];

/**
 * Section À propos détaillée
 */
const About = ({ className = '' }) => {
  const { lang } = useLanguage();
  
  const t = {
    FR: {
      eyebrow: 'À propos',
      title: 'Qui suis-je ?',
      intro: 'Passionné par la technologie et la musique, je combine ces deux univers pour créer des expériences uniques.',
      bio: [
        'Étudiant à Epitech à La Réunion, je me spécialise dans le développement web full-stack tout en poursuivant ma passion pour le DJing.',
        'Mon objectif : créer des applications web modernes et performantes, tout en faisant vibrer les foules sur les dancefloors de l\'île.',
        'Je crois que la créativité n\'a pas de limites, que ce soit dans le code ou derrière les platines.',
      ],
      values: {
        title: 'Mes valeurs',
        items: [
          { icon: '🎯', title: 'Excellence', desc: 'Toujours viser le meilleur' },
          { icon: '🤝', title: 'Collaboration', desc: 'Ensemble on va plus loin' },
          { icon: '💡', title: 'Innovation', desc: 'Penser différemment' },
          { icon: '❤️', title: 'Passion', desc: 'Aimer ce qu\'on fait' },
        ],
      },
      journey: 'Mon parcours',
      downloadCv: 'Télécharger mon CV',
    },
    EN: {
      eyebrow: 'About',
      title: 'Who am I?',
      intro: 'Passionate about technology and music, I combine these two worlds to create unique experiences.',
      bio: [
        'Student at Epitech in Reunion Island, I specialize in full-stack web development while pursuing my passion for DJing.',
        'My goal: create modern and high-performance web applications, while making crowds dance on the island\'s dancefloors.',
        'I believe creativity has no limits, whether in code or behind the decks.',
      ],
      values: {
        title: 'My values',
        items: [
          { icon: '🎯', title: 'Excellence', desc: 'Always aim for the best' },
          { icon: '🤝', title: 'Collaboration', desc: 'Together we go further' },
          { icon: '💡', title: 'Innovation', desc: 'Think differently' },
          { icon: '❤️', title: 'Passion', desc: 'Love what you do' },
        ],
      },
      journey: 'My journey',
      downloadCv: 'Download my CV',
    },
  };

  const content = t[lang] || t.FR;

  return (
    <section id="about" className={`about ${className}`}>
      <div className="about__container">
        {/* Header */}
        <div className="about__header">
          <span className="about__eyebrow">{content.eyebrow}</span>
          <h2 className="about__title">{content.title}</h2>
          <p className="about__intro">{content.intro}</p>
        </div>

        {/* Main content */}
        <div className="about__grid">
          {/* Bio */}
          <div className="about__bio">
            <div className="about__avatar">
              <img 
                src="/avatar.jpg" 
                alt="DJ BEN"
                loading="lazy"
              />
              <div className="about__avatar-ring" />
            </div>
            <div className="about__bio-text">
              {content.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <a href="/cv.pdf" download className="about__cv-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {content.downloadCv}
              </a>
            </div>
          </div>

          {/* Skills highlights */}
          <div className="about__skills">
            {SKILLS_HIGHLIGHTS.map((skill, i) => (
              <div key={i} className="about__skill-card">
                <span className="about__skill-icon">{skill.icon}</span>
                <h4>{skill.label}</h4>
                <p>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="about__values">
          <h3>{content.values.title}</h3>
          <div className="about__values-grid">
            {content.values.items.map((value, i) => (
              <div key={i} className="about__value-card">
                <span className="about__value-icon">{value.icon}</span>
                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="about__timeline">
          <h3>{content.journey}</h3>
          <div className="about__timeline-track">
            {TIMELINE.map((item, i) => (
              <div key={i} className="about__timeline-item">
                <span className="about__timeline-year">{item.year}</span>
                <div className="about__timeline-content">
                  <h4>{item.event}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
