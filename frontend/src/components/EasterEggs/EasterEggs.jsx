import { useEffect, useState, useCallback } from "react";
import "./EasterEggs.css";

// Easter egg: Cliquer 5 fois sur le logo = disco mode
// Easter egg: Taper "dj" = son de scratch
// Easter egg: Taper "42" = message Epitech

function EasterEggs() {
  const [discoMode, setDiscoMode] = useState(false);
  const [showMessage, setShowMessage] = useState(null);
  const [typedKeys, setTypedKeys] = useState("");

  const playSound = useCallback((type) => {
    // Create audio context for sound effects
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === "scratch") {
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(200, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
      oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
    } else if (type === "success") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(523, audioCtx.currentTime);
      oscillator.frequency.setValueAtTime(659, audioCtx.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(784, audioCtx.currentTime + 0.2);
    }
    
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.3);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      setTypedKeys(prev => (prev + key).slice(-10));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (typedKeys.endsWith("dj")) {
      playSound("scratch");
      setShowMessage({ text: "🎧 Wicky wicky!", type: "dj" });
      setTimeout(() => setShowMessage(null), 2000);
      setTypedKeys("");
    } else if (typedKeys.endsWith("42")) {
      playSound("success");
      setShowMessage({ text: "🚀 The answer to life, the universe, and everything!", type: "42" });
      setTimeout(() => setShowMessage(null), 3000);
      setTypedKeys("");
    } else if (typedKeys.endsWith("epitech")) {
      setShowMessage({ text: "🎓 Tek1 > Tek2 > Tek3 > ... > 🏆", type: "epitech" });
      setTimeout(() => setShowMessage(null), 3000);
      setTypedKeys("");
    } else if (typedKeys.endsWith("disco")) {
      setDiscoMode(true);
      setTimeout(() => setDiscoMode(false), 5000);
      setTypedKeys("");
    }
  }, [typedKeys, playSound]);

  useEffect(() => {
    if (discoMode) {
      document.body.classList.add("disco-mode");
    } else {
      document.body.classList.remove("disco-mode");
    }
  }, [discoMode]);

  if (!showMessage) return null;

  return (
    <div className={`easter-egg-message egg-${showMessage.type}`}>
      {showMessage.text}
    </div>
  );
}

export default EasterEggs;
