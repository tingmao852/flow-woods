import { motion } from 'framer-motion';
import { useDiary } from './DiaryContext';

export default function DiaryFab() {
  const { open } = useDiary();

  return (
    <motion.button
      type="button"
      onClick={open}
      aria-label="写今日日记"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white/50 text-ink shadow-lg backdrop-blur-md"
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08, rotate: -6 }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 21c3-1 6-1 8-3 5-5 9-9 10-10a2.1 2.1 0 0 0-3-3c-1 1-5 5-10 10-2 2-2 5-3 8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M13 5.5 18.5 11" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </motion.button>
  );
}
