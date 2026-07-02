import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDiary } from './DiaryContext';
import { getTodayEntry, updateTodayEntry } from '../utils/dataModel';

const today = new Date();
const dateLabel = `${today.getFullYear()} 年 ${today.getMonth() + 1} 月 ${today.getDate()} 日`;

export default function DiarySheet() {
  const { isOpen, close } = useDiary();
  const [text, setText] = useState('');

  useEffect(() => {
    if (isOpen) {
      setText(getTodayEntry()?.diary ?? '');
    }
  }, [isOpen]);

  const handleFinish = () => {
    updateTodayEntry({ diary: text });
    close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleFinish}
          />
          <motion.div
            className="paper-sheet fixed inset-x-0 bottom-0 z-50 mx-auto flex h-[70vh] max-w-[480px] flex-col px-7 pb-8 pt-6 shadow-2xl"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '120%', rotate: -3, opacity: 0.4 }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
          >
            <div className="mb-2 h-1 w-10 self-center rounded-full bg-ink/15" />
            <p className="font-hand text-xl text-ink/70">{dateLabel}</p>
            <textarea
              autoFocus
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="把心头的重量，放在这张纸上。它可以承载。"
              className="brush-underline mt-6 flex-1 resize-none bg-transparent font-hand text-2xl leading-loose text-ink/90 outline-none placeholder:text-ink/35"
            />
            <button
              type="button"
              onClick={handleFinish}
              className="mt-6 self-center rounded-full bg-ink/85 px-10 py-3 font-body text-sm tracking-widest text-paper transition hover:bg-ink"
            >
              完成
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
