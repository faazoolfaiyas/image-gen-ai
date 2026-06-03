'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../_lib/AppContext';

const NAV = [
  { href: '/chat', label: 'Chat', icon: ChatIcon },
  { href: '/gallery', label: 'Gallery', icon: GalleryIcon },
];

const glassBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.26)',
  backdropFilter: 'blur(60px)',
  WebkitBackdropFilter: 'blur(60px)',
  border: '1px solid rgba(255,255,255,0.4)',
  color: '#ffffff',
};

export default function Sidebar() {
  const pathname = usePathname();
  const { user, signOut } = useApp();

  return (
    <>
      {/* Mobile: floating glass pill */}
      <nav className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
        <div className="mx-auto flex max-w-sm items-center justify-center gap-0.5 rounded-full border px-1.5 py-1.5 shadow-2xl"
          style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(56px)', WebkitBackdropFilter: 'blur(56px)', borderColor: 'rgba(255,255,255,0.12)' }}>
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  active ? 'shadow-lg' : 'text-white/55 hover:text-white/85'
                }`}
                style={active ? glassBtn : undefined}>
                <Icon active={active} /><span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Desktop: glass sidebar */}
      <aside className="fixed top-0 left-0 z-40 hidden h-full w-60 flex-col border-r md:flex"
        style={{ background: 'rgba(0,0,0,0.04)', backdropFilter: 'blur(60px)', WebkitBackdropFilter: 'blur(60px)', borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2.5 px-5 pt-6 pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold shadow-lg"
            style={{ ...glassBtn, color: '#ffffff' }}>I</div>
          <span className="text-base font-bold tracking-tight text-white">Imagen</span>
        </div>
        <div className="flex flex-col gap-1 px-3">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  active ? 'shadow-lg' : 'text-white/55 hover:bg-white/6 hover:text-white/85'
                }`}
                style={active ? glassBtn : undefined}>
                <Icon active={active} />{label}
              </Link>
            );
          })}
        </div>
        <div className="mt-auto px-3 pb-6">
          <div className="rounded-2xl border px-4 py-3.5"
            style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(48px)' }}>
            <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
            <p className="text-[11px] text-white/35 truncate">{user?.email}</p>
            <button onClick={signOut} className="mt-2 text-[11px] font-semibold text-white/65 hover:text-white transition-colors">Sign out →</button>
          </div>
        </div>
      </aside>
    </>
  );
}

function ChatIcon({ active }: { active: boolean }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#ffffff' : 'rgba(255,255,255,0.25)'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function GalleryIcon({ active }: { active: boolean }) {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#ffffff' : 'rgba(255,255,255,0.25)'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
    </svg>
  );
}
