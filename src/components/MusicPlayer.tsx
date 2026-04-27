import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const DUMMY_TRACKS = [
  {
    id: 1,
    title: "Neon Nights",
    artist: "AI Synthwave Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Cyber City Cruising",
    artist: "AI Synthwave Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "AI Synthwave Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = 0.5;
    }

    const audio = audioRef.current;
    
    if (audio.src !== track.url) {
      audio.src = track.url;
      setProgress(0);
      if (isPlaying) {
        audio.play().catch(e => console.error("Playback prevented", e));
      }
    }

    const onTimeUpdate = () => {
      setProgress((audio.currentTime / (audio.duration || 1)) * 100);
    };

    const onEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentTrackIndex, track.url]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="space-y-4 flex-1">
        {DUMMY_TRACKS.map((t, idx) => {
          const isActive = currentTrackIndex === idx;
          return (
            <div 
              key={t.id} 
              onClick={() => { setCurrentTrackIndex(idx); setIsPlaying(true); }}
              className={`p-3 flex items-center gap-3 transition-colors cursor-pointer border-l-2 ${isActive ? 'bg-zinc-900 border-cyan-500' : 'hover:bg-zinc-900 border-transparent'}`}
            >
              <div className="w-10 h-10 bg-zinc-800 rounded flex items-center justify-center text-zinc-600 font-bold shrink-0">
                {isActive && isPlaying ? (
                  <div className="w-2 h-4 bg-cyan-500 animate-pulse"></div>
                ) : (
                  <span className={isActive ? 'text-cyan-500' : ''}>{idx + 1}</span>
                )}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className={`text-sm font-semibold truncate ${isActive ? 'text-cyan-400' : 'text-zinc-300'}`}>{t.title}</div>
                <div className="text-xs text-zinc-500 truncate">{t.artist}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mini-player Controls */}
      <div className="mt-8 p-4 rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 flex flex-col gap-4 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
        
        {/* Track Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500 rounded flex-shrink-0 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.3)]">
             <div className="w-5 h-5 border-2 border-black/50 rotate-45"></div>
          </div>
          <div className="flex-1 overflow-hidden">
            <h3 className="text-sm font-bold text-white truncate">{track.title}</h3>
            <p className="text-xs text-zinc-500 truncate">{track.artist}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full flex flex-col gap-1.5">
          <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-pink-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
              style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between text-zinc-400">
          <Volume2 size={16} className="text-zinc-500" />
          
          <div className="flex items-center gap-4">
            <button onClick={handlePrev} className="hover:text-white transition-colors">
              <SkipBack size={20} />
            </button>
            <button 
              onClick={togglePlay} 
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaying ? (
                <Pause size={18} fill="currentColor" />
              ) : (
                <Play size={18} className="translate-x-0.5" fill="currentColor" />
              )}
            </button>
            <button onClick={handleNext} className="hover:text-white transition-colors">
              <SkipForward size={20} />
            </button>
          </div>
          
          <div className="w-4" /> {/* Spacer */}
        </div>

      </div>
    </div>
  );
}
