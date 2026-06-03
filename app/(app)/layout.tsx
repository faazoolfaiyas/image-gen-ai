'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../_components/Sidebar';
import { useApp } from '../_lib/AppContext';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user } = useApp();
  const router = useRouter();

  useEffect(() => { if (!user) router.replace('/'); }, [user, router]);

  if (!user) {
    return (
      <div className="flex min-h-full items-center justify-center" style={{ background: 'linear-gradient(160deg, #070b19, #0f1832 40%, #1a2745 70%, #140b2e)' }}>
        <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-white/10 border-t-white/60" />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col md:flex-row"
      style={{ background: 'linear-gradient(160deg, #070b19 0%, #0f1832 35%, #1a2745 65%, #140b2e 100%)' }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 md:ml-60">
        <div className="mx-auto w-full max-w-4xl px-3 py-4 sm:px-5 sm:py-6 md:px-8 md:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
