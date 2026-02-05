import { useState, useEffect, useCallback } from 'react';
import './TypeWriter.css';

/**
 * Composant d'effet machine à écrire
 */
const TypeWriter = ({
  words = [],
  speed = 100,
  deleteSpeed = 50,
  delay = 2000,
  loop = true,
  cursor = true,
  cursorChar = '|',
  className = '',
  onComplete,
}) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  const type = useCallback(() => {
    const currentWord = words[wordIndex] || '';
    
    if (isWaiting) return;

    if (!isDeleting) {
      // Typing
      if (text.length < currentWord.length) {
        setText(currentWord.substring(0, text.length + 1));
      } else {
        // Word complete
        if (loop || wordIndex < words.length - 1) {
          setIsWaiting(true);
          setTimeout(() => {
            setIsWaiting(false);
            setIsDeleting(true);
          }, delay);
        } else {
          onComplete?.();
        }
      }
    } else {
      // Deleting
      if (text.length > 0) {
        setText(text.substring(0, text.length - 1));
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }
  }, [text, wordIndex, isDeleting, isWaiting, words, delay, loop, onComplete]);

  useEffect(() => {
    const timeout = setTimeout(
      type,
      isDeleting ? deleteSpeed : speed
    );
    return () => clearTimeout(timeout);
  }, [type, isDeleting, deleteSpeed, speed]);

  return (
    <span className={`typewriter ${className}`}>
      <span className="typewriter__text">{text}</span>
      {cursor && (
        <span className={`typewriter__cursor ${isWaiting ? 'blink' : ''}`}>
          {cursorChar}
        </span>
      )}
    </span>
  );
};

export default TypeWriter;
