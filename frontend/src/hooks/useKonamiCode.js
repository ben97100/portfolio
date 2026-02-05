import { useState, useEffect, useCallback } from 'react';

/**
 * Hook pour détecter le Konami Code ou d'autres séquences de touches
 * Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
 */
const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown', 
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight', 
  'KeyB', 'KeyA'
];

export const useKonamiCode = (callback, sequence = KONAMI_CODE) => {
  const [inputSequence, setInputSequence] = useState([]);
  const [isActivated, setIsActivated] = useState(false);

  const handleKeyDown = useCallback((e) => {
    setInputSequence(prev => {
      const newSequence = [...prev, e.code].slice(-sequence.length);
      
      if (newSequence.join(',') === sequence.join(',')) {
        setIsActivated(true);
        callback?.();
        return [];
      }
      
      return newSequence;
    });
  }, [callback, sequence]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const reset = useCallback(() => {
    setIsActivated(false);
    setInputSequence([]);
  }, []);

  return { isActivated, reset };
};

export default useKonamiCode;
