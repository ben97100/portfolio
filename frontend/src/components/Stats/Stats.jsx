import { useState, useEffect, useRef } from 'react';
import './Stats.css';

const STATS = [
  { value: 3, suffix: '+', label: 'Années d\'expérience', icon: '📅' },
  { value: 15, suffix: '+', label: 'Projets réalisés', icon: '💻' },
  { value: 50, suffix: '+', label: 'Events DJ', icon: '🎧' },
  { value: 100, suffix: '%', label: 'Satisfaction client', icon: '⭐' },
];

/**
 * Hook pour l'animation de comptage
 */
const useCountUp = (end, duration = 2000, startOnView = true) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) {
      setHasStarted(true);
    }
  }, [startOnView]);

  useEffect(() => {
    if (!startOnView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [hasStarted, startOnView]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted]);

  return { count, ref };
};

/**
 * Composant Stats avec compteurs animés
 */
const Stats = ({ className = '' }) => {
  return (
    <section className={`stats ${className}`}>
      <div className="stats__container">
        <div className="stats__grid">
          {STATS.map((stat, index) => (
            <StatCard key={index} stat={stat} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ stat, delay }) => {
  const { count, ref } = useCountUp(stat.value, 2000 + delay);

  return (
    <div ref={ref} className="stats__card">
      <span className="stats__icon">{stat.icon}</span>
      <div className="stats__value">
        <span className="stats__number">{count}</span>
        <span className="stats__suffix">{stat.suffix}</span>
      </div>
      <span className="stats__label">{stat.label}</span>
    </div>
  );
};

export default Stats;
