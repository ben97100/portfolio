import React, { useState, useRef, useEffect } from 'react';
import { FaMusic, FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const stored = localStorage.getItem('musicEnabled');
    if (stored === 'true') {
      setIsPlaying(true);
      audioRef.current?.play().catch(() => {});
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
      localStorage.setItem('musicEnabled', !isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      <div className={`fixed bottom-6 left-6 z-50 transition-all duration-300 ${isExpanded ? 'w-64' : 'w-auto'}`}>
        <div className="bg-slate-900/90 border border-white/10 rounded-full backdrop-blur-xl shadow-lg">
          <div className="flex items-center gap-3 p-2">
            <button
              onClick={togglePlay}
              className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <FaPause className="text-white text-sm" /> : <FaPlay className="text-white text-sm ml-0.5" />}
            </button>

            {isExpanded && (
              <>
                <div className="flex-1">
                  <p className="text-white text-xs font-medium truncate">Ambient Music</p>
                  <p className="text-white/50 text-xs">SoundHelix</p>
                </div>
                <button onClick={toggleMute} className="p-2 text-white/70 hover:text-white transition-colors">
                  {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                </button>
              </>
            )}

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 text-white/70 hover:text-white transition-colors"
              aria-label="Music settings"
            >
              <FaMusic />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}