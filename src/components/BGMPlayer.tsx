import { motion } from 'framer-motion';
import { useAudio } from './AudioContext';

export default function BGMPlayer() {
  const { isPlaying, toggle } = useAudio();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={isPlaying ? '暂停背景音乐' : '播放背景音乐'}
      className="fixed bottom-6 right-[4.75rem] z-40 flex h-10 w-10 items-center justify-center rounded-full bg-white/40 text-ink backdrop-blur-md transition hover:bg-white/70"
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08 }}
    >
      {isPlaying ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 18V5l10-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="3" y1="21" x2="21" y2="3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}
    </motion.button>
  );
}
