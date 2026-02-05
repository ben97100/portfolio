import { useState, useEffect, useRef, useCallback } from "react";
import "./Terminal.css";

const MATRIX_CHARS = Array.from({ length: 50 }, (_, i) => ({
  left: `${i * 2}%`,
  delay: `${(i * 0.04) % 2}s`,
  duration: `${1 + (i % 3)}s`,
  char: String.fromCharCode(0x30a0 + (i * 7) % 96),
}));

const COMMANDS = {
  help: {
    description: "Affiche la liste des commandes",
    execute: () => `
╔════════════════════════════════════════╗
║         DJ BEN TERMINAL v1.0           ║
╠════════════════════════════════════════╣
║  help      - Liste des commandes       ║
║  about     - À propos de moi           ║
║  skills    - Mes compétences           ║
║  projects  - Mes projets               ║
║  contact   - Me contacter              ║
║  play      - Jouer de la musique 🎵    ║
║  dj        - Mode DJ 🎧                ║
║  matrix    - Easter egg 💊             ║
║  clear     - Effacer le terminal       ║
║  exit      - Fermer le terminal        ║
╚════════════════════════════════════════╝
`,
  },
  about: {
    description: "À propos de moi",
    execute: () => `
👤 DJ BEN - Développeur & DJ
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 Île de La Réunion
🎓 Étudiant à Epitech
💻 Full-Stack Developer (React, Node.js)
🎧 DJ Shatta / Afro / Kompa

"Je code le jour, je mix la nuit."
`,
  },
  skills: {
    description: "Mes compétences",
    execute: () => `
💪 COMPÉTENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🖥️  FRONTEND
   React ████████████████████ 90%
   JavaScript ██████████████████ 88%
   HTML/CSS █████████████████████ 95%

⚙️  BACKEND
   Node.js ████████████████ 85%
   Express ████████████████ 82%
   Python ██████████████ 70%

🛠️  DEVOPS
   Docker ██████████████ 72%
   Git ██████████████████ 88%

🎧  DJ / AUDIO
   DJing ████████████████████ 90%
   Production ████████████████ 80%
`,
  },
  projects: {
    description: "Mes projets",
    execute: () => `
🚀 PROJETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. 🎨 Portfolio DJ BEN
   React + Vite + EmailJS
   Status: En cours ████████░░ 75%

2. 🔐 API REST Sécurisée
   Node.js + JWT + Zod
   Status: Terminé ██████████ 100%

3. 🤖 Bot Discord Musical
   Discord.js + FFmpeg
   Status: Terminé ██████████ 100%

4. 📊 Dashboard Analytics
   React + Chart.js + WebSocket
   Status: Terminé ██████████ 100%

Tape "open <numéro>" pour plus de détails.
`,
  },
  contact: {
    description: "Me contacter",
    execute: () => `
📬 CONTACT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📧 Email: contact@djben.dev
🔗 GitHub: github.com/djben
💼 LinkedIn: linkedin.com/in/djben
📸 Instagram: @dj_ben_974

💬 Scroll vers la section contact
   ou envoie-moi un message direct!
`,
  },
  play: {
    description: "Joue de la musique",
    execute: () => `
🎵 NOW PLAYING...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  ♫ Afro Vibes Mix - DJ BEN ♫

  ▶ ━━━━━━━━━━━━━━━━━━━━ 0:00

  [Clique sur 🎵 en bas à droite]

`,
  },
  dj: {
    description: "Mode DJ",
    execute: () => `
🎧 DJ MODE ACTIVATED!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

    ╭──────────────────────╮
    │  ◉◉◉   DJ BEN   ◉◉◉  │
    │ ╭────╮       ╭────╮  │
    │ │ ◎  │       │ ◎  │  │
    │ │    │  ═══  │    │  │
    │ ╰────╯       ╰────╯  │
    │   [1] [2] [3] [4]    │
    │   ●○○○ ●●○○ ●●●○     │
    ╰──────────────────────╯

  🔊 Volume: ██████████ 100%
  🎚️ BPM: 128
  `,
  },
  matrix: {
    description: "Easter egg Matrix",
    execute: () => "MATRIX_MODE",
  },
  clear: {
    description: "Effacer le terminal",
    execute: () => "CLEAR",
  },
  exit: {
    description: "Fermer le terminal",
    execute: () => "EXIT",
  },
};

export default function Terminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", content: 'Bienvenue! Tape "help" pour commencer.' },
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMatrixMode, setIsMatrixMode] = useState(false);
  
  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "`") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = useCallback((cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    setHistory((prev) => [...prev, { type: "command", content: `$ ${cmd}` }]);

    const command = COMMANDS[trimmed];
    
    if (command) {
      const result = command.execute();
      
      if (result === "CLEAR") {
        setHistory([{ type: "system", content: "Terminal effacé." }]);
      } else if (result === "EXIT") {
        setIsOpen(false);
      } else if (result === "MATRIX_MODE") {
        setIsMatrixMode(true);
        setHistory((prev) => [
          ...prev,
          { type: "matrix", content: "Suivez le lapin blanc... 🐰" },
        ]);
        setTimeout(() => setIsMatrixMode(false), 5000);
      } else {
        setHistory((prev) => [...prev, { type: "output", content: result }]);
      }
    } else {
      setHistory((prev) => [
        ...prev,
        {
          type: "error",
          content: `Commande non reconnue: "${cmd}". Tape "help" pour la liste.`,
        },
      ]);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <>
      <button
        className="terminal-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle terminal"
        title="Terminal (Ctrl + `)"
      >
        <span className="terminal-icon">{">"}_</span>
      </button>

      {isOpen && (
        <div className={`terminal-overlay ${isMatrixMode ? "matrix" : ""}`}>
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-buttons">
                <button
                  className="terminal-btn close"
                  onClick={() => setIsOpen(false)}
                />
                <button className="terminal-btn minimize" />
                <button className="terminal-btn maximize" />
              </div>
              <span className="terminal-title">DJ BEN Terminal</span>
            </div>

            <div className="terminal-content" ref={terminalRef}>
              {history.map((item, i) => (
                <div key={i} className={`terminal-line ${item.type}`}>
                  <pre>{item.content}</pre>
                </div>
              ))}

              {isMatrixMode && (
                <div className="matrix-rain">
                  {MATRIX_CHARS.map((m, i) => (
                    <span
                      key={i}
                      style={{
                        left: m.left,
                        animationDelay: m.delay,
                        animationDuration: m.duration,
                      }}
                    >
                      {m.char}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <form className="terminal-input-wrapper" onSubmit={handleSubmit}>
              <span className="terminal-prompt">$</span>
              <input
                ref={inputRef}
                type="text"
                className="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tape une commande..."
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
