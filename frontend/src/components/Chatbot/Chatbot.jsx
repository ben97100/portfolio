import React, { useState, useEffect, useRef } from 'react';
import { FaRobot, FaTimes, FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';

const quickReplies = {
  fr: [
    { label: 'Projets', response: 'Vous pouvez voir mes projets dans la section Projets !' },
    { label: 'Compétences', response: 'Je maîtrise React, Node.js, Python, Docker, et plus encore !' },
    { label: 'Contact', response: 'Utilisez le formulaire de contact pour me joindre !' },
  ],
  en: [
    { label: 'Projects', response: 'You can check my projects in the Projects section!' },
    { label: 'Skills', response: 'I master React, Node.js, Python, Docker, and more!' },
    { label: 'Contact', response: 'Use the contact form to reach me!' },
  ],
};

const links = {
  fr: { github: 'Mon GitHub', linkedin: 'Mon LinkedIn', email: 'Envoyer un email' },
  en: { github: 'My GitHub', linkedin: 'My LinkedIn', email: 'Send email' },
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Salut ! Je suis l\'assistant de Benoit. Comment puis-je vous aider ?' }
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('fr');
  const messagesEnd = useRef(null);

  useEffect(() => {
    const lang = localStorage.getItem('language') || 'fr';
    setLanguage(lang);
  }, []);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { from: 'user', text }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text: 'Merci pour votre message ! Je reviens vers vous bientôt.' }]);
    }, 500);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const t = links[language] || links.fr;
  const replies = quickReplies[language] || quickReplies.fr;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/30 hover:scale-110 transition-transform z-50"
        aria-label="Ouvrir le chat"
      >
        <FaRobot className="text-blue-950 text-2xl" />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 md:w-96 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl">
          <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FaRobot className="text-blue-950 text-xl" />
              <span className="font-bold text-blue-950">Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-blue-950 hover:text-blue-800">
              <FaTimes />
            </button>
          </div>

          <div className="h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.from === 'user' ? 'bg-cyan-400 text-blue-950' : 'bg-white/10 text-white'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEnd} />
          </div>

          <div className="p-2 border-t border-white/10 flex flex-wrap gap-2">
            {replies.map((reply, i) => (
              <button
                key={i}
                onClick={() => sendMessage(reply.label)}
                className="px-3 py-1 bg-white/5 text-white text-xs rounded-full hover:bg-cyan-400/20 transition-colors"
              >
                {reply.label}
              </button>
            ))}
          </div>

          <div className="p-3 border-t border-white/10 flex gap-2">
            <div className="flex gap-2 flex-1">
              <a href="https://github.com/ben97100" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/benoît-maillot-5551bb347" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors">
                <FaLinkedin />
              </a>
              <a href="mailto:benoit.maillot@epitech.eu" className="p-2 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors">
                <FaEnvelope />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Votre message..."
              className="flex-1 p-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/40 focus:outline-none focus:border-cyan-400"
            />
            <button type="submit" className="p-2 bg-cyan-400 text-blue-950 rounded-lg hover:bg-cyan-300 transition-colors">
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </>
  );
}