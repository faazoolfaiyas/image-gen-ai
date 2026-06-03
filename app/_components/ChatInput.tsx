'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';

interface Props { onSend: (prompt: string) => void; disabled?: boolean; }

const PLACEHOLDERS = [
  'Describe an image...',
  'A serene lake at sunset...',
  'A cyberpunk city street...',
  'A cozy cabin in the woods...',
  'An abstract watercolor painting...',
  'A futuristic space station...',
];

export default function ChatInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState('');
  const taRef = useRef<HTMLTextAreaElement>(null);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState('');
  const [typing, setTyping] = useState(true); // true = typing, false = deleting

  // ── Loop typing animation ─────────────────────────────────────────
  useEffect(() => {
    const current = PLACEHOLDERS[placeholderIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayedPlaceholder.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayedPlaceholder(current.slice(0, displayedPlaceholder.length + 1));
        }, 60 + Math.random() * 40);
      } else {
        // Pause at full text, then start deleting
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayedPlaceholder.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedPlaceholder(displayedPlaceholder.slice(0, -1));
        }, 25);
      } else {
        // Move to next placeholder
        setPlaceholderIdx((prev) => (prev + 1) % PLACEHOLDERS.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedPlaceholder, typing, placeholderIdx]);

  const send = () => {
    const t = value.trim();
    if (!t || disabled) return;
    onSend(t); setValue('');
    if (taRef.current) taRef.current.style.height = 'auto';
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const onInput = () => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 100)}px`;
  };

  const glassBox: React.CSSProperties = {
    background: 'rgba(255,255,255,0.18)',
    backdropFilter: 'blur(48px)',
    WebkitBackdropFilter: 'blur(48px)',
    border: '1px solid rgba(255,255,255,0.22)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
  };

  const glassBtn: React.CSSProperties = {
    background: 'rgba(255,255,255,0.24)',
    backdropFilter: 'blur(60px)',
    WebkitBackdropFilter: 'blur(60px)',
    border: '1px solid rgba(255,255,255,0.28)',
    color: '#ffffff',
    boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
  };

  return (
    <div className="flex items-end gap-2 rounded-3xl px-4 py-3 transition-all sm:px-5 sm:py-3.5" style={glassBox}>
      <textarea
        ref={taRef} value={value}
        onChange={(e) => { setValue(e.target.value); onInput(); }}
        onKeyDown={onKey}
        placeholder={value ? '' : displayedPlaceholder}
        rows={1} disabled={disabled}
        className="max-h-[100px] flex-1 resize-none bg-transparent text-base outline-none disabled:opacity-30 sm:text-lg"
        style={{ color: '#ffffff' }}
      />
      {/* Cursor blink when typing animation is active */}
      {!value && (
        <span className="mr-1 h-4 w-[1.5px] shrink-0 animate-pulse self-center bg-[#ffffff]" />
      )}
      <button
        onClick={send} disabled={disabled || !value.trim()}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold transition-all active:scale-90 disabled:opacity-25 disabled:scale-100 sm:h-10 sm:w-10"
        style={glassBtn}
        aria-label="Send">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </div>
  );
}
