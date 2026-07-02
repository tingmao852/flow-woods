import { useState } from 'react';
import { motion } from 'framer-motion';
import { stressColor } from '../utils/colors';

interface PressureSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export default function PressureSlider({ value, onChange }: PressureSliderProps) {
  const [dragging, setDragging] = useState(false);

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between text-2xl">
        <span title="平静湖面">🌊</span>
        <span title="暴风雨树林">🌪️</span>
      </div>
      <input
        type="range"
        min={0}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        onPointerDown={() => setDragging(true)}
        onPointerUp={() => setDragging(false)}
        className="pressure-slider"
        style={{ accentColor: stressColor(value) }}
      />
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 text-center"
      >
        <span className="font-display text-3xl text-ink/85">{value}</span>
        <span className="ml-2 font-body text-sm text-ink/50">/ 10</span>
      </motion.div>
      <p className={`mt-1 text-center font-hand text-lg text-ink/60 transition-opacity ${dragging ? 'opacity-100' : 'opacity-70'}`}>
        {stressLabel(value)}
      </p>
    </div>
  );
}

function stressLabel(value: number): string {
  if (value <= 2) return '像湖面一样平静';
  if (value <= 4) return '有一点涟漪';
  if (value <= 6) return '风渐渐大了';
  if (value <= 8) return '树梢在摇晃';
  return '暴风雨将至';
}
