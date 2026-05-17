import React from 'react';
import './Loader.css';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-900 to-blue-700">
      <div className="flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-2xl animate-pulse-slow">BM</div>
        <div className="text-white/90">Initialisation...</div>
      </div>
    </div>
  );
}