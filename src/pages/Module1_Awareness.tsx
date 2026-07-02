import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '../components/Layout';
import PressureSlider from '../components/PressureSlider';
import { stressColor } from '../utils/colors';
import { updateTodayEntry } from '../utils/dataModel';

export default function Module1Awareness() {
  const [level, setLevel] = useState(3);
  const [source, setSource] = useState('');
  const [confirmed, setConfirmed] = useState<null | 'controllable' | 'uncontrollable'>(null);
  const navigate = useNavigate();

  const choose = (kind: 'controllable' | 'uncontrollable') => {
    setConfirmed(kind);
    updateTodayEntry({
      stressLevel: level,
      stressSource: source,
      controllability:
        kind === 'controllable'
          ? { controllable: [source], uncontrollable: [] }
          : { controllable: [], uncontrollable: [source] },
    });
    setTimeout(() => navigate(kind === 'controllable' ? '/solve' : '/relax'), 650);
  };

  return (
    <Layout>
      <div className="relative">
        <motion.div
          className="pointer-events-none fixed inset-0 -z-10 opacity-30 transition-colors duration-700"
          animate={{ backgroundColor: stressColor(level) }}
        />

        <p className="mb-8 text-center font-hand text-xl text-ink/65">
          不是评判。只是像看一片云一样，看你的压力。
        </p>

        <div className="rounded-2xl border border-white/70 bg-white/50 p-6 shadow-md backdrop-blur-md">
          <PressureSlider value={level} onChange={setLevel} />
        </div>

        <div className="mt-6">
          <input
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="如果压力有形状，它是什么？一句话就够了。"
            className="brush-underline w-full bg-transparent pb-2 font-hand text-xl text-ink/85 outline-none placeholder:text-ink/40"
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => choose('controllable')}
            className="rounded-2xl bg-warm/60 py-5 font-display text-lg text-ink/85 shadow-sm"
          >
            部分可控
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => choose('uncontrollable')}
            className="rounded-2xl bg-calm/60 py-5 font-display text-lg text-ink/85 shadow-sm"
          >
            完全不可控
          </motion.button>
        </div>

        <AnimatePresence>
          {confirmed && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center font-hand text-lg text-ink/60"
            >
              {confirmed === 'controllable' ? '好的，去看看能做些什么……' : '好的，先陪自己呼吸一会儿……'}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
