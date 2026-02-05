import { useState, useEffect } from 'react';
import './ScrollProgress.css';

/**
 * Barre de progression du scroll
 */
const ScrollProgress = ({ 
  position = 'top', // 'top', 'bottom', 'left', 'right'
  color = 'gradient',
  height = 4,
  showPercentage = false,
  className = '',
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHorizontal = position === 'top' || position === 'bottom';

  return (
    <>
      <div 
        className={`scroll-progress scroll-progress--${position} scroll-progress--${color} ${className}`}
        style={{ 
          [isHorizontal ? 'height' : 'width']: `${height}px`,
        }}
      >
        <div 
          className="scroll-progress__bar"
          style={{ 
            [isHorizontal ? 'width' : 'height']: `${progress}%`,
          }}
        />
      </div>
      
      {showPercentage && (
        <div className="scroll-progress__percentage">
          {Math.round(progress)}%
        </div>
      )}
    </>
  );
};

export default ScrollProgress;
