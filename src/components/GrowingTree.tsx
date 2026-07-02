import { motion } from 'framer-motion';

interface GrowingTreeProps {
  totalDays: number;
}

export default function GrowingTree({ totalDays }: GrowingTreeProps) {
  const stage = totalDays >= 30 ? 'big' : totalDays >= 10 ? 'small' : 'sprout';
  const label =
    stage === 'big' ? '一棵已经枝繁叶茂的树' : stage === 'small' ? '一棵正在长高的小树' : '一颗刚发芽的种子';

  return (
    <div className="flex flex-col items-center py-6">
      <motion.svg
        key={stage}
        width="88"
        height="96"
        viewBox="0 0 88 96"
        initial={{ opacity: 0, scale: 0.85, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <line x1="44" y1="96" x2="44" y2={stage === 'sprout' ? 78 : stage === 'small' ? 60 : 40} stroke="#8a6a4a" strokeWidth="4" strokeLinecap="round" />
        {stage === 'sprout' && (
          <>
            <ellipse cx="36" cy="74" rx="10" ry="6" fill="#9BAF8C" transform="rotate(-20 36 74)" />
            <ellipse cx="52" cy="74" rx="10" ry="6" fill="#9BAF8C" transform="rotate(20 52 74)" />
          </>
        )}
        {stage === 'small' && (
          <>
            <circle cx="44" cy="46" r="20" fill="#9BAF8C" opacity="0.9" />
            <circle cx="30" cy="56" r="13" fill="#a8bc99" opacity="0.85" />
            <circle cx="58" cy="56" r="13" fill="#a8bc99" opacity="0.85" />
          </>
        )}
        {stage === 'big' && (
          <>
            <circle cx="44" cy="34" r="26" fill="#8ba178" />
            <circle cx="20" cy="48" r="18" fill="#9BAF8C" />
            <circle cx="68" cy="48" r="18" fill="#9BAF8C" />
            <circle cx="44" cy="54" r="20" fill="#a8bc99" opacity="0.9" />
          </>
        )}
      </motion.svg>
      <p className="mt-2 font-hand text-base text-ink/55">
        第 {totalDays} 天 · {label}
      </p>
    </div>
  );
}
