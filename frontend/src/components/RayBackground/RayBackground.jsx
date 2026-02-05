import { useEffect, useRef } from 'react';
import './RayBackground.css';

const RayBackground = ({ 
  variant = 'default', // 'default', 'subtle', 'intense', 'spotlight'
  interactive = true,
  className = '' 
}) => {
  const containerRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    if (!interactive || !containerRef.current || !spotlightRef.current) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth) * 100;
      const y = (clientY / innerHeight) * 100;
      
      spotlightRef.current.style.setProperty('--mouse-x', `${x}%`);
      spotlightRef.current.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);

  return (
    <div 
      ref={containerRef}
      className={`ray-background ray-background--${variant} ${className}`}
    >
      <div className="ray-background__conic" />
      
      <div className="ray-background__linear">
        <div className="ray ray--1" />
        <div className="ray ray--2" />
        <div className="ray ray--3" />
        <div className="ray ray--4" />
        <div className="ray ray--5" />
        <div className="ray ray--6" />
      </div>

      <div className="ray-background__orbs">
        <div className="orb orb--1" />
        <div className="orb orb--2" />
        <div className="orb orb--3" />
      </div>

      {interactive && (
        <div ref={spotlightRef} className="ray-background__spotlight" />
      )}

      <div className="ray-background__grid" />

      <div className="ray-background__noise" />
    </div>
  );
};

export default RayBackground;
