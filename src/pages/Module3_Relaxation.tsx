import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import BreathingCircle from '../components/BreathingCircle';
import RelaxationTimer from '../components/RelaxationTimer';
import { useAudio } from '../components/AudioContext';
import { updateTodayEntry, addSkill } from '../utils/dataModel';

type Training = 'breathing' | 'muscle' | 'visualization' | null;

const ENTRIES: { id: Exclude<Training, null>; glyph: string; label: string; hint: string }[] = [
  { id: 'breathing', glyph: '🪶', label: '跟随光斑', hint: '呼吸训练' },
  { id: 'muscle', glyph: '✊', label: '大地支持', hint: '肌肉放松' },
  { id: 'visualization', glyph: '🌊', label: '河流重量', hint: '可视化想象' },
];

const MUSCLE_LINES = [
  '找一个舒服的姿势坐下或躺下……',
  '感受身体与大地接触的地方，它稳稳地接住了你。',
  '把注意力带到双手，慢慢握紧，感受紧绷……然后，松开。',
  '把注意力带到肩膀，向耳朵靠近，停留一下……然后，落下。',
  '把注意力带到脸部，皱起眉眼，停留一下……然后，舒展。',
  '把注意力带到双脚，用力蜷起脚趾……然后，放松。',
  '再一次，感受身体的重量，被大地稳稳地支持着。',
  '慢慢睁开眼睛，带着这份放松，回到此刻。',
];

export default function Module3Relaxation() {
  const [active, setActive] = useState<Training>(null);

  return (
    <Layout>
      <p className="mb-8 text-center font-hand text-xl text-ink/65">
        {active ? ' ' : '选一处，安放此刻的自己。'}
      </p>

      {!active && (
        <div className="flex justify-center gap-6">
          {ENTRIES.map((e, i) => (
            <motion.button
              key={e.id}
              type="button"
              onClick={() => setActive(e.id)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-28 w-28 flex-col items-center justify-center gap-1 rounded-full border-4 border-white/80 bg-white/55 shadow-lg backdrop-blur-md"
            >
              <span className="text-3xl">{e.glyph}</span>
              <span className="font-display text-sm text-ink/85">{e.label}</span>
              <span className="font-hand text-xs text-ink/50">{e.hint}</span>
            </motion.button>
          ))}
        </div>
      )}

      {active === 'breathing' && <BreathingSession onBack={() => setActive(null)} />}
      {active === 'muscle' && <MuscleSession onBack={() => setActive(null)} />}
      {active === 'visualization' && <VisualizationSession onBack={() => setActive(null)} />}
    </Layout>
  );
}

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <button type="button" onClick={onBack} className="mb-4 font-body text-sm text-ink/45 hover:text-ink/70">
      ← 返回
    </button>
  );
}

function useDuckedBgm() {
  const { duck, restore } = useAudio();
  useEffect(() => {
    duck();
    return () => restore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

function BreathingSession({ onBack }: { onBack: () => void }) {
  useDuckedBgm();
  const [elapsed, setElapsed] = useState(0);

  const finish = () => {
    updateTodayEntry({ relaxationType: 'breathing', relaxationDuration: elapsed });
    addSkill('breathing');
    onBack();
  };

  return (
    <div className="flex flex-col items-center">
      <BackButton onBack={finish} />
      <BreathingCircle onPressChange={() => {}} />
      <div className="mt-6">
        <RelaxationTimer running onElapsedChange={setElapsed} />
      </div>
    </div>
  );
}

function MuscleSession({ onBack }: { onBack: () => void }) {
  useDuckedBgm();
  const [idx, setIdx] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const done = idx >= MUSCLE_LINES.length - 1;

  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setIdx((v) => v + 1), 6500);
    return () => clearTimeout(t);
  }, [idx, done]);

  const finish = () => {
    updateTodayEntry({ relaxationType: 'muscle', relaxationDuration: elapsed });
    addSkill('muscle');
    onBack();
  };

  return (
    <div className="flex flex-col items-center">
      <BackButton onBack={finish} />
      <div className="flex h-52 w-full items-center justify-center rounded-2xl border border-white/70 bg-white/50 px-6 text-center shadow-md backdrop-blur-md">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-hand text-2xl leading-relaxed text-ink/80"
        >
          {MUSCLE_LINES[idx]}
        </motion.p>
      </div>
      <div className="mt-6">
        <RelaxationTimer running onElapsedChange={setElapsed} />
      </div>
      {done && (
        <button
          type="button"
          onClick={finish}
          className="mt-6 rounded-full bg-ink/80 px-8 py-3 text-sm text-paper transition hover:bg-ink"
        >
          完成
        </button>
      )}
    </div>
  );
}

function VisualizationSession({ onBack }: { onBack: () => void }) {
  useDuckedBgm();
  const [elapsed, setElapsed] = useState(0);

  const finish = () => {
    updateTodayEntry({ relaxationType: 'visualization', relaxationDuration: elapsed });
    addSkill('visualization');
    onBack();
  };

  return (
    <div className="flex flex-col items-center">
      <BackButton onBack={finish} />
      <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/40">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #cfe0dd 0%, #a9c3bd 55%, #7fa89e 100%)',
          }}
        />
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-xl"
            style={{ left: `${10 + i * 15}%`, top: '-10%' }}
            animate={{ top: '110%', x: [0, 12, -8, 0] }}
            transition={{ duration: 8 + i, repeat: Infinity, delay: i * 1.3, ease: 'linear' }}
          >
            🍃
          </motion.span>
        ))}
        <p className="absolute inset-x-0 bottom-4 text-center font-hand text-lg text-white/90 drop-shadow">
          像落叶一样，交给河流带走。
        </p>
      </div>
      <div className="mt-6">
        <RelaxationTimer running onElapsedChange={setElapsed} />
      </div>
    </div>
  );
}
