import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import GrowingTree from '../components/GrowingTree';
import ReturnBanner from '../components/ReturnBanner';
import { useDiary } from '../components/DiaryContext';
import { registerVisit, daysSinceLastVisit, recentEntries, loadData, AppData } from '../utils/dataModel';

const MODULES = [
  { to: '/awareness', title: '今日，林间的风', subtitle: '记录你的压力', glyph: '🌲' },
  { to: '/solve', title: '林间石阶', subtitle: '问题解决工具箱', glyph: '🪨' },
  { to: '/relax', title: '呼吸室', subtitle: '放松技能练习', glyph: '🪶' },
  { to: '/review', title: '四季画册', subtitle: '复盘与成长', glyph: '📖' },
];

export default function Home() {
  const navigate = useNavigate();
  const { open } = useDiary();

  const [data, setData] = useState<AppData>(() => loadData());
  const hasRegisteredVisit = useRef(false);
  const isNewDayRef = useRef(false);

  // registerVisit() mutates localStorage, so it must run exactly once per
  // real mount — guard against React 18 StrictMode's dev-only double effect
  // invocation, which would otherwise see its own write on the second pass.
  useEffect(() => {
    if (hasRegisteredVisit.current) return;
    hasRegisteredVisit.current = true;
    const { data: next, isNewDay } = registerVisit();
    setData(next);
    isNewDayRef.current = isNewDay;
  }, []);

  // Separate effect (runs after the one above, same commit) so StrictMode's
  // mount→cleanup→mount cycle re-arms the timeout instead of losing it.
  useEffect(() => {
    if (!isNewDayRef.current) return;
    const t = setTimeout(() => {
      isNewDayRef.current = false;
      open();
    }, 500);
    return () => clearTimeout(t);
  }, [open]);

  const away = daysSinceLastVisit(data);
  const recent = recentEntries(data, 3).filter((e) => typeof e.stressLevel === 'number');
  const highStress = recent.length >= 2 && recent.every((e) => (e.stressLevel ?? 0) >= 7);

  return (
    <Layout>
      {away >= 2 && <ReturnBanner variant="away" />}
      {away < 2 && highStress && <ReturnBanner variant="highStress" />}

      <div className="grid grid-cols-2 gap-4">
        {MODULES.map((m, i) => (
          <motion.button
            key={m.to}
            type="button"
            onClick={() => navigate(m.to)}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="flex flex-col items-start gap-2 rounded-2xl border border-white/70 bg-white/55 p-4 text-left shadow-md backdrop-blur-md"
          >
            <span className="text-2xl">{m.glyph}</span>
            <span className="font-display text-base leading-snug text-ink/90">{m.title}</span>
            <span className="font-hand text-base text-ink/55">{m.subtitle}</span>
          </motion.button>
        ))}
      </div>

      <GrowingTree totalDays={data.totalDays} />
    </Layout>
  );
}
