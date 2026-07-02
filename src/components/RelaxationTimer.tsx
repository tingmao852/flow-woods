import { useEffect, useRef, useState } from 'react';

interface RelaxationTimerProps {
  running: boolean;
  onElapsedChange?: (seconds: number) => void;
}

function formatTime(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function RelaxationTimer({ running, onElapsedChange }: RelaxationTimerProps) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => window.clearInterval(intervalRef.current);
  }, [running]);

  useEffect(() => {
    onElapsedChange?.(elapsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsed]);

  return (
    <p className="font-hand text-lg text-ink/50 tabular-nums">
      本次练习 {formatTime(elapsed)}
    </p>
  );
}
