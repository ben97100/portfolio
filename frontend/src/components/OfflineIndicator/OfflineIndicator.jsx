import { useState, useEffect } from "react";
import "./OfflineIndicator.css";

function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowBanner(true);
      setTimeout(() => setShowBanner(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowBanner(true);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!showBanner && isOnline) return null;

  return (
    <div className={`offline-indicator ${isOnline ? "online" : "offline"}`}>
      <span className="offline-indicator__icon">
        {isOnline ? "✅" : "📡"}
      </span>
      <span className="offline-indicator__text">
        {isOnline 
          ? "Connexion rétablie !" 
          : "Mode hors-ligne - Certaines fonctionnalités peuvent être limitées"
        }
      </span>
    </div>
  );
}

export default OfflineIndicator;
