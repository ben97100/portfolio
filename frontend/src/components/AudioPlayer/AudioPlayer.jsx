import { useState, useRef, useEffect, useCallback } from "react";
import "./AudioPlayer.css";

const TRACKS = [
  { id: 1, title: "Afro Vibes Mix", artist: "DJ BEN", duration: "3:45", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "Shatta Session", artist: "DJ BEN", duration: "4:20", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "Kompa Night", artist: "DJ BEN", duration: "5:10", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

const INITIAL_ANALYSER_DATA = Array.from({ length: 32 }, () => 0);

function Visualizer({ data }) {
  return (
    <div className="visualizer">
      {data.slice(0, 16).map((value, i) => (
        <div
          key={i}
          className="bar"
          style={{
            height: `${Math.max(4, (value / 255) * 100)}%`,
            backgroundColor: `hsl(${280 + i * 5}, 80%, ${50 + (value / 255) * 30}%)`,
          }}
        />
      ))}
    </div>
  );
}

function PlayerControls({ isPlaying, onToggle, onPrev, onNext }) {
  return (
    <div className="player-controls">
      <button className="control-btn" onClick={onPrev} aria-label="Previous">⏮️</button>
      <button className="control-btn play-btn" onClick={onToggle} aria-label={isPlaying ? "Pause" : "Play"}>
        {isPlaying ? "⏸️" : "▶️"}
      </button>
      <button className="control-btn" onClick={onNext} aria-label="Next">⏭️</button>
    </div>
  );
}

function VolumeControl({ volume, onChange }) {
  return (
    <div className="volume-container">
      <span className="volume-icon">🔊</span>
      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        value={volume}
        onChange={onChange}
        className="volume-slider"
      />
    </div>
  );
}

function TrackList({ tracks, currentTrack, onSelect }) {
  return (
    <div className="track-list">
      {tracks.map((t, i) => (
        <button
          key={t.id}
          className={`track-item ${i === currentTrack ? "active" : ""}`}
          onClick={() => onSelect(i)}
        >
          <span className="track-num">{i + 1}</span>
          <span className="track-name">{t.title}</span>
          <span className="track-duration">{t.duration}</span>
        </button>
      ))}
    </div>
  );
}

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isExpanded, setIsExpanded] = useState(false);
  const [analyserData, setAnalyserData] = useState(INITIAL_ANALYSER_DATA);
  
  const audioRef = useRef(null);
  const analyserRef = useRef(null);
  const audioContextRef = useRef(null);
  const animationRef = useRef(null);

  const handleNext = useCallback(() => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    if (isPlaying) {
      setTimeout(() => audioRef.current?.play(), 100);
    }
  }, [isPlaying]);

  const handlePrev = useCallback(() => {
    setCurrentTrack((prev) => prev === 0 ? TRACKS.length - 1 : prev - 1);
    setProgress(0);
    if (isPlaying) {
      setTimeout(() => audioRef.current?.play(), 100);
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setupAudioContext = () => {
      if (audioContextRef.current) return;
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 64;
      const source = audioContextRef.current.createMediaElementSource(audio);
      source.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current.destination);
    };

    const handlePlay = () => {
      setupAudioContext();
      if (audioContextRef.current?.state === "suspended") {
        audioContextRef.current.resume();
      }
    };

    audio.addEventListener("play", handlePlay);
    return () => audio.removeEventListener("play", handlePlay);
  }, []);

  useEffect(() => {
    if (!isPlaying || !analyserRef.current) {
      cancelAnimationFrame(animationRef.current);
      return;
    }

    const updateVisualizer = () => {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      analyserRef.current.getByteFrequencyData(dataArray);
      setAnalyserData(Array.from(dataArray));
      animationRef.current = requestAnimationFrame(updateVisualizer);
    };

    updateVisualizer();
    return () => cancelAnimationFrame(animationRef.current);
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => setProgress((audio.currentTime / audio.duration) * 100 || 0);
    const handleEnded = () => handleNext();

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", handleEnded);
    
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [handleNext]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = percent * audioRef.current.duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const handleTrackSelect = (index) => {
    setCurrentTrack(index);
    setProgress(0);
    setTimeout(() => {
      audioRef.current?.play();
      setIsPlaying(true);
    }, 100);
  };

  const track = TRACKS[currentTrack];

  return (
    <div className={`audio-player ${isExpanded ? "expanded" : ""}`}>
      <button className="player-toggle" onClick={() => setIsExpanded(!isExpanded)} aria-label="Toggle player">
        <span className="toggle-icon">🎵</span>
        {isPlaying && (
          <span className="playing-indicator">
            <span></span><span></span><span></span>
          </span>
        )}
      </button>

      <div className="player-content">
        <Visualizer data={analyserData} />

        <div className="track-info">
          <span className="track-title">{track.title}</span>
          <span className="track-artist">{track.artist}</span>
        </div>

        <PlayerControls isPlaying={isPlaying} onToggle={togglePlay} onPrev={handlePrev} onNext={handleNext} />

        <div className="progress-container" onClick={handleProgressClick}>
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>

        <VolumeControl volume={volume} onChange={handleVolumeChange} />
        <TrackList tracks={TRACKS} currentTrack={currentTrack} onSelect={handleTrackSelect} />
      </div>

      <audio ref={audioRef} src={track.src} preload="metadata" crossOrigin="anonymous" />
    </div>
  );
}
