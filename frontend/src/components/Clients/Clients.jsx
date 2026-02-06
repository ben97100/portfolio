import './Clients.css';

const CLIENTS = [
  { name: 'Epitech', logo: '🎓', url: 'https://epitech.eu' },
];

/**
 * Section logos clients / collaborateurs
 */
const Clients = ({ className = '' }) => {
  return (
    <section className={`clients ${className}`}>
      <div className="clients__container">
        <p className="clients__label">Ils m'ont fait confiance</p>
        
        <div className="clients__track">
          <div className="clients__list">
            {[...CLIENTS, ...CLIENTS].map((client, index) => (
              <div key={index} className="clients__item">
                <span className="clients__logo">{client.logo}</span>
                <span className="clients__name">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
