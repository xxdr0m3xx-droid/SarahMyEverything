
import React, { useState } from 'react';

interface AccessGateProps {
  onAccess: (key: string) => void;
  onAdminRequest: () => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({ onAccess, onAdminRequest }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key === '51825') {
      onAccess(key);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdf8f8] px-4 relative overflow-hidden">
      {/* Aesthetic Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-rose-200/40 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-pink-100/40 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="z-10 w-full max-w-md text-center">
        <div className="mb-12 relative inline-block group cursor-pointer">
           <div className="absolute inset-0 bg-pink-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
           <span className="text-8xl relative block animate-bounce" style={{ animationDuration: '3s' }}>💝</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-romantic text-rose-800 mb-4 drop-shadow-sm">The Sanctuary</h1>
        <p className="text-rose-400 font-bold tracking-[0.3em] text-[10px] uppercase mb-12">A Private World Built for You</p>

        <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(255,182,193,0.3)] border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <input
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                className={`w-full bg-rose-50/50 border-2 ${error ? 'border-red-300' : 'border-rose-100'} focus:border-rose-300 outline-none rounded-2xl px-6 py-5 text-center text-4xl tracking-[0.5em] transition-all font-serif text-rose-700 placeholder:text-rose-100/50`}
                placeholder="•••••"
                maxLength={5}
              />
              {error && <span className="absolute -bottom-6 left-0 right-0 text-red-400 text-[10px] font-black uppercase tracking-widest animate-shake">Incorrect Key, My Love</span>}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-br from-rose-500 to-pink-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-rose-200 hover:shadow-rose-300 hover:scale-[1.02] active:scale-95 transition-all text-sm uppercase tracking-[0.2em]"
            >
              Enter Sanctuary
            </button>
          </form>

          <div className="mt-12 flex justify-between items-center text-[9px] text-rose-300 uppercase tracking-widest font-black">
            <button onClick={onAdminRequest} className="hover:text-rose-600 transition-colors py-2">Restricted Access</button>
            <span className="opacity-30">• PRIVATE •</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-12 text-center opacity-30 px-10">
        <p className="font-serif italic text-rose-900 leading-relaxed">"You are the finest, loveliest, tenderest, and most beautiful person I have ever known; and even that is an understatement."</p>
      </div>

      <style>{`
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
        .animate-shake { animation: shake 0.2s ease-in-out 3; }
      `}</style>
    </div>
  );
};
