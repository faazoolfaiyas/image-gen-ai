'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../_lib/AppContext';

export default function AuthForm() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [focused, setFocused] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useApp();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    if (!email || !password || (mode === 'signup' && !name)) { setError('Please fill in all fields.'); setLoading(false); return; }
    if (!email.includes('@')) { setError('Please enter a valid email.'); setLoading(false); return; }
    if (password.length < 4) { setError('Password must be at least 4 characters.'); setLoading(false); return; }
    mode === 'signup' ? signUp(name, email) : signIn(name || email.split('@')[0], email);
    setLoading(false); router.push('/chat');
  };

  const glassInput = 'w-full rounded-2xl px-4 py-3 text-base outline-none transition-all duration-200';
  const glassInputBg = {
    background: 'rgba(255,255,255,0.2)',
    backdropFilter: 'blur(60px)',
    WebkitBackdropFilter: 'blur(60px)',
  };

  return (
    <div className="w-full max-w-[380px] animate-scale-in">
      {/* Glass card */}
      <div
        className="relative overflow-hidden rounded-3xl border px-6 py-8 shadow-2xl sm:px-8 sm:py-10"
        style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(56px)', WebkitBackdropFilter: 'blur(56px)', borderColor: 'rgba(255,255,255,0.15)' }}
      >
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold shadow-lg animate-pulse-glow sm:h-14 sm:w-14 sm:text-2xl"
            style={{ background: 'rgba(255,255,255,0.24)', backdropFilter: 'blur(42px)', color: '#ffffff' }}>I</div>
        </div>

        <h1 className="mb-1 text-center text-xl font-bold tracking-tight text-white sm:text-2xl">
          {mode === 'login' ? 'Welcome back' : 'Get started'}
        </h1>
        <p className="mb-6 text-center text-xs text-white/50 sm:text-sm">
          {mode === 'login' ? 'Sign in to continue' : 'Create your free account'}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          {mode === 'signup' && (
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/55">Name</label>
              <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)}
                onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                placeholder="Your name"
                className={glassInput}
                style={{ ...glassInputBg, color: '#ffffff', border: `1.5px solid ${focused === 'name' ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)'}`, boxShadow: focused === 'name' ? '0 0 0 3px rgba(255,255,255,0.06)' : 'none' }}
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/55">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
              placeholder="you@example.com"
              className={glassInput}
              style={{ ...glassInputBg, color: '#ffffff', border: `1.5px solid ${focused === 'email' ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)'}`, boxShadow: focused === 'email' ? '0 0 0 3px rgba(255,255,255,0.06)' : 'none' }}
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-white/55">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocused('password')} onBlur={() => setFocused(null)}
              placeholder="••••••••"
              className={glassInput}
              style={{ ...glassInputBg, color: '#ffffff', border: `1.5px solid ${focused === 'password' ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.25)'}`, boxShadow: focused === 'password' ? '0 0 0 3px rgba(255,255,255,0.06)' : 'none' }}
            />
          </div>

          {error && <p className="rounded-2xl bg-red-500/15 backdrop-blur px-4 py-2.5 text-[11px] font-medium text-red-200">{error}</p>}

          {/* White glass button */}
          <button type="submit" disabled={loading}
            className="mt-2 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-200 active:scale-[0.96] disabled:opacity-30 disabled:scale-100"
            style={{
              background: 'rgba(255,255,255,0.26)',
              backdropFilter: 'blur(42px)',
              WebkitBackdropFilter: 'blur(42px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#ffffff',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
            }}>
            {loading ? <Spinner /> : null}
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-white/50">
          {mode === 'login' ? "No account?" : 'Have an account?'}{' '}
          <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
            className="font-semibold text-white/80 hover:text-white transition-colors">
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#ffffff" strokeWidth="4" className="opacity-25" />
      <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" fill="#ffffff" className="opacity-75" />
    </svg>
  );
}
