import { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';

const BASE_VOLUME = 0.3;
const DUCKED_VOLUME = 0.12;

interface AudioCtxValue {
  isPlaying: boolean;
  isStarted: boolean;
  start: () => void;
  toggle: () => void;
  duck: () => void;
  restore: () => void;
}

const Ctx = createContext<AudioCtxValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const targetVolume = useRef(BASE_VOLUME);

  useEffect(() => {
    const audio = new Audio('/audio/mijo.m4a');
    audio.loop = true;
    audio.volume = BASE_VOLUME;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const start = () => {
    const audio = audioRef.current;
    if (!audio || isStarted) return;
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsStarted(true);
      })
      .catch(() => {
        // Autoplay was blocked; user can still hit the toggle button.
      });
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!isStarted) {
      start();
      return;
    }
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const fadeTo = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    targetVolume.current = value;
    const step = () => {
      if (!audioRef.current) return;
      const diff = targetVolume.current - audioRef.current.volume;
      if (Math.abs(diff) < 0.01) {
        audioRef.current.volume = targetVolume.current;
        return;
      }
      audioRef.current.volume += diff * 0.15;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const duck = () => fadeTo(DUCKED_VOLUME);
  const restore = () => fadeTo(BASE_VOLUME);

  return (
    <Ctx.Provider value={{ isPlaying, isStarted, start, toggle, duck, restore }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAudio must be used within AudioProvider');
  return ctx;
}
