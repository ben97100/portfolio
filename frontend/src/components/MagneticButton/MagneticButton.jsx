import { useRef, useState, useCallback } from 'react';
import './MagneticButton.css';

/**
 * Bouton avec effet magnétique au hover
 */
const MagneticButton = ({ 
  children, 
  className = '', 
  strength = 30,
  radius = 200,
  ...props 
}) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < radius) {
      const pull = (1 - distance / radius) * strength;
      setPosition({
        x: (distX / distance) * pull || 0,
        y: (distY / distance) * pull || 0,
      });
      setIsHovered(true);
    } else {
      setPosition({ x: 0, y: 0 });
      setIsHovered(false);
    }
  }, [strength, radius]);

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  return (
    <button
      ref={buttonRef}
      className={`magnetic-button ${isHovered ? 'magnetic-button--active' : ''} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
      {...props}
    >
      <span className="magnetic-button__content">{children}</span>
      <span className="magnetic-button__glow" />
    </button>
  );
};

export default MagneticButton;
