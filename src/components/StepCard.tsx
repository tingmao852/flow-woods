import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StepCardProps {
  step: number;
  total: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function StepCard({ step, total, title, subtitle, children }: StepCardProps) {
  return (
    <motion.div
      key={step}
      initial={{ opacity: 0, rotateY: -12, x: 40 }}
      animate={{ opacity: 1, rotateY: 0, x: 0 }}
      exit={{ opacity: 0, rotateY: 12, x: -40 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      style={{ transformPerspective: 1200 }}
      className="rounded-2xl border border-white/70 bg-white/55 p-6 shadow-lg backdrop-blur-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="font-hand text-lg text-ink/50">
          第 {step} / {total} 步
        </span>
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-5 rounded-full transition-colors ${i < step ? 'bg-ink/60' : 'bg-ink/15'}`}
            />
          ))}
        </div>
      </div>
      <h2 className="font-display text-2xl text-ink/90">{title}</h2>
      {subtitle && <p className="mt-1 font-hand text-lg text-ink/55">{subtitle}</p>}
      <div className="mt-5">{children}</div>
    </motion.div>
  );
}
