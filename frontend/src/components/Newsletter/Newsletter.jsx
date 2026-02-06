import { useState } from 'react';
import { useLanguage } from '../../hooks';
import './Newsletter.css';

/**
 * Section Newsletter pour capturer des emails
 */
const Newsletter = ({ className = '' }) => {
  const { lang } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const t = {
    FR: {
      title: 'Restez informé',
      subtitle: 'Recevez mes derniers projets et articles directement dans votre boîte mail.',
      placeholder: 'Votre adresse email',
      button: 'S\'inscrire',
      loading: 'Inscription...',
      success: 'Merci ! Vous êtes inscrit 🎉',
      error: 'Erreur, veuillez réessayer',
      privacy: 'Pas de spam. Désinscription possible à tout moment.',
    },
    EN: {
      title: 'Stay updated',
      subtitle: 'Get my latest projects and articles directly in your inbox.',
      placeholder: 'Your email address',
      button: 'Subscribe',
      loading: 'Subscribing...',
      success: 'Thanks! You\'re subscribed 🎉',
      error: 'Error, please try again',
      privacy: 'No spam. Unsubscribe anytime.',
    },
  };

  const content = t[lang] || t.FR;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || status === 'loading') return;

    setStatus('loading');
    
    // Simulation d'envoi (remplacer par votre API)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Stocker localement pour demo
      const subscribers = JSON.parse(localStorage.getItem('newsletter-subscribers') || '[]');
      subscribers.push({ email, date: new Date().toISOString() });
      localStorage.setItem('newsletter-subscribers', JSON.stringify(subscribers));
      
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className={`newsletter ${className}`}>
      <div className="newsletter__container">
        <div className="newsletter__content">
          <div className="newsletter__icon">📬</div>
          <h3 className="newsletter__title">{content.title}</h3>
          <p className="newsletter__subtitle">{content.subtitle}</p>
        </div>

        <form className="newsletter__form" onSubmit={handleSubmit}>
          <div className="newsletter__input-wrapper">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={content.placeholder}
              required
              disabled={status === 'loading' || status === 'success'}
              className="newsletter__input"
            />
            <button 
              type="submit" 
              className={`newsletter__button ${status}`}
              disabled={status === 'loading' || status === 'success'}
            >
              {status === 'loading' ? content.loading : 
               status === 'success' ? '✓' : content.button}
            </button>
          </div>
          
          {status === 'success' && (
            <p className="newsletter__message newsletter__message--success">
              {content.success}
            </p>
          )}
          {status === 'error' && (
            <p className="newsletter__message newsletter__message--error">
              {content.error}
            </p>
          )}
          
          <p className="newsletter__privacy">{content.privacy}</p>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
