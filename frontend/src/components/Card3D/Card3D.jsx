import { useRef, useState, useCallback } from 'react';
import './Card3D.css';

const Card3D = ({ 
  children, 
  className = '', 
  maxTilt = 15,
  glare = true,
  rays = true,
  perspective = 1000,
  ...props 
}) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [rayAngle, setRayAngle] = useState(0);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateX = (mouseY / (rect.height / 2)) * -maxTilt;
    const rotateY = (mouseX / (rect.width / 2)) * maxTilt;
    
    const angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
    setRayAngle(angle + 90);

    setTransform(`perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);

    if (glare) {
      const glareX = ((mouseX + rect.width / 2) / rect.width) * 100;
      const glareY = ((mouseY + rect.height / 2) / rect.height) * 100;
      setGlarePosition({ x: glareX, y: glareY, opacity: 0.3 });
    }
  }, [maxTilt, perspective, glare]);

  const handleMouseLeave = useCallback(() => {
    setTransform(`perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`);
    setGlarePosition(prev => ({ ...prev, opacity: 0 }));
  }, [perspective]);

  return (
    <div 
      ref={cardRef}
      className={`card-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      {...props}
    >
      {rays && (
        <div 
          className="card-3d-rays"
          style={{ 
            '--ray-angle': `${rayAngle}deg`,
            opacity: glarePosition.opacity > 0 ? 1 : 0
          }}
        />
      )}
      
      {glare && (
        <div 
          className="card-3d-glare"
          style={{
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 255, 255, 0.4), transparent 50%)`,
            opacity: glarePosition.opacity
          }}
        />
      )}
      
      <div className="card-3d-content">
        {children}
      </div>
    </div>
  );
};

export default Card3D;
