import { useState } from 'react';
import { useLanguage } from '../../hooks';
import './FAQ.css';

const FAQ_DATA = {
  FR: [
    {
      question: 'Quels sont vos tarifs ?',
      answer: 'Les tarifs varient en fonction du projet. Pour le développement web, je propose des forfaits adaptés à vos besoins. Pour les prestations DJ, les prix dépendent du type d\'événement et de la durée. Contactez-moi pour un devis personnalisé !',
    },
    {
      question: 'Quels sont vos délais de réalisation ?',
      answer: 'Les délais dépendent de la complexité du projet. Un site vitrine simple peut être livré en 1-2 semaines, tandis qu\'une application web complète nécessite généralement 1-3 mois. Je vous fournis un planning précis dès le début du projet.',
    },
    {
      question: 'Travaillez-vous à distance ?',
      answer: 'Oui ! Je travaille avec des clients du monde entier. Basé à La Réunion, je suis habitué au travail à distance avec des outils comme Slack, Discord, et Zoom pour une communication efficace.',
    },
    {
      question: 'Quel type de musique jouez-vous en tant que DJ ?',
      answer: 'Je suis spécialisé dans la House, Tech-House, et Electro, mais je m\'adapte à tous les styles selon l\'événement : anniversaires, mariages, soirées corporate, festivals...',
    },
    {
      question: 'Proposez-vous des services de maintenance ?',
      answer: 'Absolument ! Je propose des contrats de maintenance pour garder votre site à jour, sécurisé et performant. Cela inclut les mises à jour, les sauvegardes, et le support technique.',
    },
    {
      question: 'Puis-je voir des exemples de vos travaux ?',
      answer: 'Bien sûr ! Consultez la section "Projets" de ce portfolio pour découvrir mes réalisations. Vous pouvez également me demander des références spécifiques à votre domaine.',
    },
  ],
  EN: [
    {
      question: 'What are your rates?',
      answer: 'Rates vary depending on the project. For web development, I offer packages tailored to your needs. For DJ services, prices depend on the type of event and duration. Contact me for a personalized quote!',
    },
    {
      question: 'What are your delivery times?',
      answer: 'Timelines depend on project complexity. A simple showcase website can be delivered in 1-2 weeks, while a complete web application typically requires 1-3 months. I provide a precise schedule from the start.',
    },
    {
      question: 'Do you work remotely?',
      answer: 'Yes! I work with clients worldwide. Based in Reunion Island, I\'m used to remote work with tools like Slack, Discord, and Zoom for effective communication.',
    },
    {
      question: 'What type of music do you play as a DJ?',
      answer: 'I specialize in House, Tech-House, and Electro, but I adapt to all styles depending on the event: birthdays, weddings, corporate parties, festivals...',
    },
    {
      question: 'Do you offer maintenance services?',
      answer: 'Absolutely! I offer maintenance contracts to keep your site updated, secure, and performant. This includes updates, backups, and technical support.',
    },
    {
      question: 'Can I see examples of your work?',
      answer: 'Of course! Check out the "Projects" section of this portfolio to discover my work. You can also ask me for references specific to your field.',
    },
  ],
};

/**
 * Section FAQ avec accordéon
 */
const FAQ = ({ className = '' }) => {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = FAQ_DATA[lang] || FAQ_DATA.FR;

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`faq ${className}`}>
      <div className="faq__container">
        <div className="faq__header">
          <span className="faq__eyebrow">FAQ</span>
          <h2 className="faq__title">
            {lang === 'EN' ? 'Frequently Asked Questions' : 'Questions Fréquentes'}
          </h2>
          <p className="faq__subtitle">
            {lang === 'EN' 
              ? 'Find answers to the most common questions'
              : 'Trouvez les réponses aux questions les plus courantes'
            }
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`faq__item ${openIndex === index ? 'faq__item--open' : ''}`}
            >
              <button
                className="faq__question"
                onClick={() => toggleFaq(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <svg 
                  className="faq__icon"
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <div className="faq__answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq__cta">
          <p>
            {lang === 'EN' 
              ? 'Still have questions?'
              : 'Vous avez encore des questions ?'
            }
          </p>
          <a href="#contact" className="faq__cta-btn">
            {lang === 'EN' ? 'Contact me' : 'Contactez-moi'}
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
