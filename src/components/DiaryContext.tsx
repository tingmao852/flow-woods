import { createContext, useContext, useMemo, useState, useCallback, ReactNode } from 'react';

interface DiaryCtxValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const Ctx = createContext<DiaryCtxValue | null>(null);

export function DiaryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDiary() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useDiary must be used within DiaryProvider');
  return ctx;
}
