import { useRef, useEffect, useState } from 'react';
import './ParallaxSection.css';

/**
 * Section avec effet parallax au scroll
 */
const ParallaxSection = ({ 
  children, 
  speed = 0.5, 
  className = '',
  direction = 'up', // 'up', 'down', 'left', 'right'
  ...props 
}) => {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const scrolled = window.innerHeight - rect.top;
      const parallaxOffset = scrolled * speed * 0.1;
      
      setOffset(parallaxOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  const getTransform = () => {
    switch (direction) {
      case 'down': return `translateY(${offset}px)`;
      case 'left': return `translateX(${-offset}px)`;
      case 'right': return `translateX(${offset}px)`;
      case 'up':
      default: return `translateY(${-offset}px)`;
    }
  };

  return (
    <div 
      ref={sectionRef}
      className={`parallax-section ${className}`}
      {...props}
    >
      <div 
        className="parallax-section__content"
        style={{ transform: getTransform() }}
      >
        {children}
      </div>
    </div>
  );
};

export default ParallaxSection;
