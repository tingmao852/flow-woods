import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTE_MOOD } from '../utils/colors';
import { loadData } from '../utils/dataModel';
import BGMPlayer from './BGMPlayer';
import DiaryFab from './DiaryFab';
import DiarySheet from './DiarySheet';

const today = new Date();
const dateLabel = `${today.getFullYear()} 年 ${today.getMonth() + 1} 月 ${today.getDate()} 日`;

interface LayoutProps {
  children: ReactNode;
  hideChrome?: boolean; // used on the onboarding screen
}

export default function Layout({ children, hideChrome }: LayoutProps) {
  const { pathname } = useLocation();
  const mood = ROUTE_MOOD[pathname] ?? ROUTE_MOOD['/'];
  const nickname = loadData().settings.nickname;

  return (
    <>
      <div
        className="oil-painting min-h-screen w-full"
        style={{ ['--mood' as string]: mood }}
      >
        <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col px-6 pb-10">
          {!hideChrome && (
            <header className="flex items-center justify-between py-6 font-body text-sm text-ink/60">
              <span>{dateLabel}</span>
              {nickname && <span className="font-display text-base text-ink/85">你好，{nickname}</span>}
            </header>
          )}
          <main className="flex-1">{children}</main>
        </div>
      </div>
      {!hideChrome && (
        <>
          <BGMPlayer />
          <DiaryFab />
          <DiarySheet />
        </>
      )}
    </>
  );
}
