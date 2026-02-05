import { useState } from "react";
import "./Tooltip.css";

const POSITIONS = {
  top: "tooltip--top",
  bottom: "tooltip--bottom",
  left: "tooltip--left",
  right: "tooltip--right",
};

export default function Tooltip({ 
  children, 
  content, 
  position = "top",
  delay = 200 
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  const handleMouseEnter = () => {
    const id = setTimeout(() => setIsVisible(true), delay);
    setTimeoutId(id);
  };

  const handleMouseLeave = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsVisible(false);
  };

  return (
    <div 
      className="tooltip-wrapper"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children}
      {isVisible && content && (
        <div 
          className={`tooltip ${POSITIONS[position]}`}
          role="tooltip"
        >
          {content}
          <div className="tooltip__arrow" />
        </div>
      )}
    </div>
  );
}
