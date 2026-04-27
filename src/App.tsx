import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="h-screen w-full bg-black text-zinc-100 font-sans overflow-hidden flex flex-col border-4 border-zinc-900 selection:bg-fuchsia-500/30">
      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-sm flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <div className="w-4 h-4 border-2 border-black"></div>
          </div>
          <h1 className="text-xl font-black tracking-tighter uppercase italic text-cyan-400 shadow-cyan-900/20">Snake<span className="text-pink-500">Synth</span> v2.0</h1>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Left/Sidebar: Music Player */}
        <aside className="w-[340px] bg-zinc-950 border-r border-zinc-800 p-6 flex flex-col overflow-y-auto shrink-0">
          <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Playlist & Controls</h2>
          <MusicPlayer />
        </aside>

        {/* Right/Main: Snake Game */}
        <section className="flex-1 bg-zinc-900 flex flex-col items-center justify-center relative p-8 overflow-y-auto">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)] pointer-events-none"></div>
          <SnakeGame />
        </section>
      </main>
    </div>
  );
}

