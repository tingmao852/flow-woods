import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { useAudio } from '../components/AudioContext';
import { loadData, saveData } from '../utils/dataModel';

export default function Login() {
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const { start } = useAudio();

  const handleEnter = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const data = loadData();
    data.settings.nickname = trimmed;
    saveData(data);
    start();
    navigate('/', { replace: true });
  };

  return (
    <Layout hideChrome>
      <div className="flex min-h-screen flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="mb-4 text-ink/70">
            <path
              d="M12 2C7 6 4 10 4 14a8 8 0 0 0 16 0c0-4-3-8-8-12Z"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path d="M12 8v13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <h1 className="font-display text-5xl tracking-wide text-ink/90">Flow Woods</h1>
          <p className="mt-1 font-display text-sm tracking-[0.35em] text-ink/50">心 流 · 林 间</p>
          <p className="mt-8 font-hand text-xl text-ink/65">在这里，回到自然的节奏。</p>

          <div className="mt-14 w-64">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
              placeholder="给自己取一个林间的名字"
              className="brush-underline w-full bg-transparent pb-2 text-center font-hand text-2xl text-ink/85 outline-none placeholder:text-ink/35"
            />
          </div>

          <motion.button
            type="button"
            onClick={handleEnter}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="mt-10 rounded-full bg-white/50 px-10 py-3.5 font-body text-sm tracking-widest text-ink/80 shadow-md backdrop-blur-md transition hover:bg-white/75"
          >
            进入森林
          </motion.button>
        </motion.div>
      </div>
    </Layout>
  );
}
