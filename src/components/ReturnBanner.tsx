import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface ReturnBannerProps {
  variant: 'away' | 'highStress';
}

export default function ReturnBanner({ variant }: ReturnBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const navigate = useNavigate();

  const copy =
    variant === 'away'
      ? '林间的路，随时欢迎你回来。'
      : '这几天风有点大。要不要去呼吸室坐一会儿？';

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/55 px-5 py-4 shadow-md backdrop-blur-md"
        >
          <p className="font-hand text-lg text-ink/70">{copy}</p>
          <div className="flex shrink-0 items-center gap-2">
            {variant === 'highStress' && (
              <button
                type="button"
                onClick={() => navigate('/relax')}
                className="rounded-full bg-ink/80 px-4 py-1.5 text-xs text-paper transition hover:bg-ink"
              >
                去呼吸
              </button>
            )}
            <button
              type="button"
              aria-label="关闭"
              onClick={() => setDismissed(true)}
              className="text-ink/40 transition hover:text-ink/70"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
