import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { loadData } from './utils/dataModel';

function isOnboarded(): boolean {
  return Boolean(loadData().settings.nickname);
}

export function RequireNickname({ children }: { children: ReactNode }) {
  if (!isOnboarded()) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function RedirectIfOnboarded({ children }: { children: ReactNode }) {
  if (isOnboarded()) return <Navigate to="/" replace />;
  return <>{children}</>;
}
