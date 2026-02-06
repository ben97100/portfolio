import { useMemo } from "react";
import "./FloatingElements.css";

const ELEMENTS = ["💿", "🎧", "🎵", "⚡", "💻", "🚀", "✨"];

function FloatingElements({ count = 15 }) {
  const elements = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: ELEMENTS[i % ELEMENTS.length],
      left: Math.random() * 100,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 20,
      size: 0.8 + Math.random() * 1.2,
    }));
  }, [count]);

  return (
    <div className="floating-elements" aria-hidden="true">
      {elements.map((el) => (
        <span
          key={el.id}
          className="floating-element"
          style={{
            left: `${el.left}%`,
            animationDelay: `${el.delay}s`,
            animationDuration: `${el.duration}s`,
            fontSize: `${el.size}rem`,
          }}
        >
          {el.emoji}
        </span>
      ))}
    </div>
  );
}

export default FloatingElements;
