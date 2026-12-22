import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AppShell, type AppRoute } from '@/components/layout/AppShell';
import { getSectionById } from '@/data/curriculum';
import { HomePage } from '@/pages/HomePage';
import { useAppStore } from '@/store/useAppStore';

// 学习页与实验室按路由懒加载，保证首页秒开
const Section2_2Page = lazy(() => import('@/pages/Section2_2Page'));
const Section3_2Page = lazy(() => import('@/pages/Section3_2Page'));
const GenericSectionPage = lazy(() => import('@/pages/GenericSectionPage'));
const SandboxPage = lazy(() => import('@/pages/SandboxPage'));
const PracticePage = lazy(() => import('@/pages/PracticePage'));

/** 使用 hash 路由：静态托管（GitHub Pages / Gitee Pages）无需服务端重写规则 */
function readRoute(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (raw === '/' || raw === '/sandbox' || raw === '/practice') {
    return raw;
  }
  if (raw.startsWith('/learn/')) {
    const sectionId = raw.slice('/learn/'.length);
    if (getSectionById(sectionId)) {
      return raw as AppRoute;
    }
  }
  return '/';
}

const PageFallback: React.FC = () => (
  <div className="flex min-h-[40vh] items-center justify-center text-sm text-slate-400">
    正在加载学习模块…
  </div>
);

export const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(() => readRoute());
  const hydrate = useAppStore((s) => s.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    if (window.location.hash.replace(/^#/, '') === next) return;
    window.location.hash = next;
  }, []);

  let page: React.ReactNode;
  if (route === '/learn/2.2') {
    page = <Section2_2Page onNavigate={navigate} />;
  } else if (route === '/learn/3.2') {
    page = <Section3_2Page onNavigate={navigate} />;
  } else if (route.startsWith('/learn/')) {
    const sectionId = route.slice('/learn/'.length);
    page = <GenericSectionPage key={sectionId} sectionId={sectionId} onNavigate={navigate} />;
  } else if (route === '/sandbox') {
    page = <SandboxPage />;
  } else if (route === '/practice') {
    page = <PracticePage onNavigate={navigate} />;
  } else {
    page = <HomePage onNavigate={navigate} />;
  }

  return (
    <AppShell currentRoute={route} onNavigate={navigate}>
      <Suspense fallback={<PageFallback />}>{page}</Suspense>
    </AppShell>
  );
};
