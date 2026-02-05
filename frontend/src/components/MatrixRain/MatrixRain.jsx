import { useEffect, useRef, useState } from 'react';
import './MatrixRain.css';

/**
 * Effet Matrix Rain (Easter Egg)
 * Activé via Konami Code ou touche 'M'
 */
const MatrixRain = ({ active = false, onClose }) => {
  const canvasRef = useRef(null);
  const [isVisible, setIsVisible] = useState(active);

  useEffect(() => {
    setIsVisible(active);
  }, [active]);

  useEffect(() => {
    if (!isVisible || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const charArray = chars.split('');
    
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Gradient effect - brighter at the bottom
        const gradient = ctx.createLinearGradient(x, y - fontSize * 10, x, y);
        gradient.addColorStop(0, 'rgba(0, 255, 0, 0)');
        gradient.addColorStop(0.8, 'rgba(0, 255, 0, 0.5)');
        gradient.addColorStop(1, '#0f0');
        ctx.fillStyle = gradient;

        ctx.fillText(char, x, y);

        // Leading character is white/bright
        ctx.fillStyle = '#fff';
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'm' || e.key === 'M') {
        setIsVisible(false);
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="matrix-rain" onClick={() => { setIsVisible(false); onClose?.(); }}>
      <canvas ref={canvasRef} />
      <div className="matrix-rain__overlay">
        <p className="matrix-rain__text">Wake up, Neo...</p>
        <p className="matrix-rain__hint">Press ESC or M to exit</p>
      </div>
    </div>
  );
};

export default MatrixRain;
