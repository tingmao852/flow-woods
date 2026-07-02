import { useEffect, useRef, useState } from 'react';

interface BreathingCircleProps {
  size?: number;
  onPressChange?: (pressed: boolean) => void;
}

const MIN_R = 46;
const MAX_R = 118;

export default function BreathingCircle({ size = 280, onPressChange }: BreathingCircleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const radiusRef = useRef(MIN_R);
  const pressedRef = useRef(false);
  const [pressed, setPressed] = useState(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const draw = () => {
      const target = pressedRef.current ? MAX_R : MIN_R;
      radiusRef.current += (target - radiusRef.current) * 0.045;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const r = radiusRef.current;

      // outer soft halo
      const halo = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, r * 1.9);
      halo.addColorStop(0, 'rgba(240, 200, 147, 0.55)');
      halo.addColorStop(1, 'rgba(240, 200, 147, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // core light
      const core = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.3, r * 0.1, cx, cy, r);
      core.addColorStop(0, '#fff7ea');
      core.addColorStop(0.5, '#f0c893');
      core.addColorStop(1, '#d4a373');
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [size]);

  const setPressed_ = (val: boolean) => {
    pressedRef.current = val;
    setPressed(val);
    onPressChange?.(val);
  };

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size, touchAction: 'none' }}
        onPointerDown={() => setPressed_(true)}
        onPointerUp={() => setPressed_(false)}
        onPointerLeave={() => setPressed_(false)}
        onPointerCancel={() => setPressed_(false)}
        className="cursor-pointer select-none"
      />
      <p className="mt-6 text-center font-hand text-xl text-ink/60">
        {pressed ? '光在生长……' : '按下，光会生长。松开，光会呼吸。'}
      </p>
    </div>
  );
}
