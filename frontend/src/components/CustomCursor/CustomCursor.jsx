import { useState, useEffect, useCallback } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [trail, setTrail] = useState([]);

  const updatePosition = useCallback((e) => {
    setPosition({ x: e.clientX, y: e.clientY });
    
    setTrail((prev) => {
      const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: Date.now() }];
      return newTrail.slice(-8);
    });
  }, []);

  const updateCursorType = useCallback((e) => {
    const target = e.target;
    const isClickable =
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.closest("a") ||
      target.closest("button") ||
      target.classList.contains("clickable") ||
      window.getComputedStyle(target).cursor === "pointer";
    
    setIsPointer(isClickable);
  }, []);

  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    document.addEventListener("mousemove", updatePosition);
    document.addEventListener("mouseover", updateCursorType);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mouseover", updateCursorType);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [updatePosition, updateCursorType]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => prev.filter((p) => Date.now() - p.id < 200));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  if ("ontouchstart" in window) return null;

  return (
    <>
      {trail.map((point, i) => (
        <div
          key={point.id}
          className="cursor-trail"
          style={{
            left: point.x,
            top: point.y,
            opacity: (i + 1) / trail.length * 0.5,
            transform: `translate(-50%, -50%) scale(${(i + 1) / trail.length * 0.8})`,
          }}
        />
      ))}
      
      <div
        className={`custom-cursor ${isPointer ? "pointer" : ""} ${isClicking ? "clicking" : ""} ${isHidden ? "hidden" : ""}`}
        style={{
          left: position.x,
          top: position.y,
        }}
      >
        <div className="cursor-dot" />
        <div className="cursor-ring" />
        {isPointer && <div className="cursor-text">Click</div>}
      </div>
    </>
  );
}
