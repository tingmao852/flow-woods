import { useMemo, useRef, useState } from 'react';
import Layout from '../components/Layout';
import StressMountain from '../components/StressMountain';
import { loadData, saveData, recentEntries, getToday } from '../utils/dataModel';
import { SKILLS, skillById, randomPoem } from '../utils/skills';

export default function Module4Review() {
  const data = useMemo(() => loadData(), []);
  const week = useMemo(() => recentEntries(data, 7), [data]);

  const usedThisWeekIds = useMemo(() => {
    const ids = new Set<string>();
    week.forEach((e) => {
      if (e.relaxationType) ids.add(e.relaxationType);
      if (e.chosenAction) ids.add('solve');
      if (typeof e.stressLevel === 'number') ids.add('awareness');
    });
    return Array.from(ids);
  }, [week]);

  const [favorites, setFavorites] = useState<string[]>(data.settings.favoriteSkills ?? []);
  const cardRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= 3) return prev;
      const next = [...prev, id];
      const d = loadData();
      d.settings.favoriteSkills = next;
      saveData(d);
      return next;
    });
  };

  const poem = useMemo(() => randomPoem(favorites.length), [favorites.length]);

  const exportCard = async () => {
    if (!cardRef.current) return;
    setExporting(true);
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(cardRef.current, { backgroundColor: null, scale: 2 });
      const link = document.createElement('a');
      link.download = `flow-woods-${getToday()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setExporting(false);
    }
  };

  return (
    <Layout>
      <h1 className="mb-1 font-display text-2xl text-ink/90">四季画册</h1>
      <p className="mb-6 font-hand text-lg text-ink/55">回顾这一周，你走过的林间小径。</p>

      <section className="rounded-2xl border border-white/70 bg-white/50 p-5 shadow-md backdrop-blur-md">
        <p className="mb-2 font-body text-xs uppercase tracking-widest text-ink/45">压力趋势</p>
        <StressMountain entries={week} />
      </section>

      <section className="mt-6">
        <p className="mb-3 font-body text-xs uppercase tracking-widest text-ink/45">本周使用的技能</p>
        <div className="flex flex-wrap gap-2">
          {usedThisWeekIds.length === 0 && (
            <p className="font-hand text-base text-ink/45">还没有练习记录，去试试呼吸室吧。</p>
          )}
          {usedThisWeekIds.map((id) => {
            const s = skillById(id);
            if (!s) return null;
            return (
              <span
                key={id}
                className="flex items-center gap-1.5 rounded-full bg-white/40 px-3 py-1.5 font-body text-sm text-ink/75"
              >
                <span>{s.glyph}</span>
                {s.name}
              </span>
            );
          })}
        </div>
      </section>

      <section className="mt-8">
        <p className="mb-3 font-body text-xs uppercase tracking-widest text-ink/45">
          个人工具箱 · 选 3 个收藏（{favorites.length}/3）
        </p>
        <div className="grid grid-cols-2 gap-2">
          {SKILLS.map((s) => {
            const id = s.id;
            const on = favorites.includes(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleFavorite(id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left font-body text-sm transition ${
                  on ? 'border-ink/60 bg-white/75' : 'border-white/60 bg-white/40'
                }`}
              >
                <span>{s.glyph}</span>
                {s.name}
              </button>
            );
          })}
        </div>
      </section>

      {favorites.length === 3 && (
        <section className="mt-8">
          <div
            ref={cardRef}
            className="rounded-2xl border-[6px] border-white/70 p-6 text-center shadow-lg"
            style={{
              // Plain gradient (no color-mix/oklch) — html2canvas can't parse
              // modern CSS color functions, and this card is captured to PNG.
              background: 'linear-gradient(160deg, #f3e3df 0%, #e8c9c9 55%, #d9a8a8 100%)',
            }}
          >
            <p className="font-display text-lg text-ink/85">{data.settings.nickname || '林间旅人'}</p>
            <div className="my-4 flex justify-center gap-4">
              {favorites.map((id) => {
                const s = skillById(id)!;
                return (
                  <div key={id} className="flex flex-col items-center gap-1">
                    <span className="text-2xl">{s.glyph}</span>
                    <span className="font-hand text-sm text-ink/70">{s.name}</span>
                  </div>
                );
              })}
            </div>
            <p className="font-hand text-lg italic text-ink/70">「{poem}」</p>
            <p className="mt-3 font-body text-xs tracking-widest text-ink/40">{getToday()} · Flow Woods</p>
          </div>
          <button
            type="button"
            onClick={exportCard}
            disabled={exporting}
            className="mt-4 w-full rounded-full bg-ink/80 py-3 text-sm text-paper transition hover:bg-ink disabled:opacity-40"
          >
            {exporting ? '生成中……' : '保存这张画'}
          </button>
        </section>
      )}
    </Layout>
  );
}
