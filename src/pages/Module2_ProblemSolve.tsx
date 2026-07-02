import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Layout from '../components/Layout';
import StepCard from '../components/StepCard';
import { updateTodayEntry } from '../utils/dataModel';

const LEAF_COLORS = ['#C1543E', '#D9A441', '#8A5A30']; // 枫叶红 / 银杏黄 / 橡叶褐
const LEAF_NAMES = ['枫叶红', '银杏黄', '橡叶褐'];

export default function Module2ProblemSolve() {
  const [step, setStep] = useState(1);
  const [controllable, setControllable] = useState('');
  const [uncontrollable, setUncontrollable] = useState('');
  const [solutions, setSolutions] = useState(['', '', '']);
  const [chosen, setChosen] = useState<number | null>(null);
  const [firstStep, setFirstStep] = useState('');
  const [falling, setFalling] = useState(false);
  const navigate = useNavigate();

  const setSolution = (i: number, val: string) => {
    setSolutions((prev) => prev.map((s, idx) => (idx === i ? val : s)));
  };

  const finish = () => {
    updateTodayEntry({
      controllability: {
        controllable: controllable ? [controllable] : [],
        uncontrollable: uncontrollable ? [uncontrollable] : [],
      },
      solutions: solutions.filter(Boolean),
      chosenAction: firstStep,
    });
    setFalling(true);
    setTimeout(() => navigate('/'), 1400);
  };

  return (
    <Layout>
      <p className="mb-6 text-center font-hand text-xl text-ink/65">林间石阶，一步一步走。</p>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <StepCard key={1} step={1} total={3} title="可控与不可控" subtitle="先把它们分开放好">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-warm/50 p-3">
                <p className="mb-2 font-hand text-base text-ink/60">可控</p>
                <textarea
                  value={controllable}
                  onChange={(e) => setControllable(e.target.value)}
                  className="h-28 w-full resize-none bg-transparent font-body text-sm text-ink/85 outline-none"
                  placeholder="我能改变的部分……"
                />
              </div>
              <div className="rounded-xl bg-calm/50 p-3">
                <p className="mb-2 font-hand text-base text-ink/60">不可控</p>
                <textarea
                  value={uncontrollable}
                  onChange={(e) => setUncontrollable(e.target.value)}
                  className="h-28 w-full resize-none bg-transparent font-body text-sm text-ink/85 outline-none"
                  placeholder="我暂时改变不了的部分……"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-6 w-full rounded-full bg-ink/80 py-3 text-sm text-paper transition hover:bg-ink"
            >
              下一步
            </button>
          </StepCard>
        )}

        {step === 2 && (
          <StepCard key={2} step={2} total={3} title="生成三个方案" subtitle="不必完美，先长出叶子">
            <div className="space-y-3">
              {solutions.map((s, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl bg-white/40 p-3">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white"
                    style={{ backgroundColor: LEAF_COLORS[i] }}
                    title={LEAF_NAMES[i]}
                  >
                    🍂
                  </span>
                  <input
                    value={s}
                    onChange={(e) => setSolution(i, e.target.value)}
                    placeholder={`方案 ${i + 1}`}
                    className="flex-1 bg-transparent font-body text-sm text-ink/85 outline-none"
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 rounded-full border border-ink/20 py-3 text-sm text-ink/60"
              >
                上一步
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex-1 rounded-full bg-ink/80 py-3 text-sm text-paper transition hover:bg-ink"
              >
                下一步
              </button>
            </div>
          </StepCard>
        )}

        {step === 3 && (
          <StepCard key={3} step={3} total={3} title="选择与行动" subtitle="哪一片叶子，最想先试试？">
            <div className="space-y-2">
              {solutions.map((s, i) =>
                s ? (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setChosen(i)}
                    className={`w-full rounded-xl border px-4 py-3 text-left font-body text-sm transition ${
                      chosen === i ? 'border-ink/60 bg-white/75' : 'border-white/60 bg-white/40'
                    }`}
                  >
                    <span className="mr-2">🍂</span>
                    {s}
                  </button>
                ) : null,
              )}
            </div>
            <input
              value={firstStep}
              onChange={(e) => setFirstStep(e.target.value)}
              placeholder="今天可以做的第一步是什么？"
              className="brush-underline mt-5 w-full bg-transparent pb-2 font-hand text-lg text-ink/85 outline-none placeholder:text-ink/40"
            />
            <button
              type="button"
              disabled={chosen === null || !firstStep}
              onClick={finish}
              className="mt-6 w-full rounded-full bg-ink/80 py-3 text-sm text-paper transition hover:bg-ink disabled:opacity-30"
            >
              确认
            </button>
          </StepCard>
        )}
      </AnimatePresence>

      {falling && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              style={{ left: `${(i * 37) % 100}%`, top: -20 }}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{ y: '110vh', opacity: 0, rotate: 180 + i * 20 }}
              transition={{ duration: 1.6 + (i % 5) * 0.15, ease: 'easeIn', delay: i * 0.04 }}
            >
              🍂
            </motion.span>
          ))}
        </div>
      )}
    </Layout>
  );
}
