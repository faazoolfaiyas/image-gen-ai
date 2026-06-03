'use client';

import { useState, useRef, useEffect } from 'react';
import { useApp } from '../../_lib/AppContext';
import ChatInput from '../../_components/ChatInput';
import UploadZone from '../../_components/UploadZone';
import ImageCard from '../../_components/ImageCard';
import type { ChatMessage } from '../../_lib/types';

let _id = Date.now();
const uid = () => `${++_id}`;
function generateImageUrl(prompt: string) {
  const seed = Math.floor(Math.random() * 1000);
  return `https://picsum.photos/seed/${(Date.now() % 100) + seed}/512/512`;
}

const glassBubble: React.CSSProperties = {
  background: 'rgba(255,255,255,0.18)',
  backdropFilter: 'blur(42px)',
  WebkitBackdropFilter: 'blur(42px)',
  border: '1px solid rgba(255,255,255,0.4)',
};

export default function ChatPage() {
  const { messages, addMessage, addImage } = useApp();
  const [generating, setGenerating] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, generating]);

  const handleSend = async (prompt: string) => {
    addMessage({ id: uid(), role: 'user', content: prompt, timestamp: Date.now() });
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));
    const image = addImage({ id: uid(), prompt, url: generateImageUrl(prompt), createdAt: Date.now(), edits: [], source: 'generated' });
    addMessage({ id: uid(), role: 'assistant', content: `Here's your image for: "${prompt}"`, image, timestamp: Date.now() });
    setGenerating(false);
  };

  return (
    <div className="flex flex-col" style={{ minHeight: 'calc(100dvh - 4rem)' }}>
      {/* Header */}
      <div className="mb-3 flex items-center justify-between sm:mb-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white sm:text-2xl">AI Image Studio</h1>
          <p className="text-[11px] font-semibold text-white/55 sm:text-sm">Describe an image and I&apos;ll generate it.</p>
        </div>
        <div className="hidden sm:block"><UploadZone compact /></div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 sm:space-y-4 pb-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center sm:py-20">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-lg sm:h-16 sm:w-16 sm:text-4xl"
              style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(60px)', border: '1px solid rgba(255,255,255,0.12)' }}>✨</div>
            <p className="text-base font-bold text-white sm:text-lg">Start creating</p>
            <p className="mt-1 max-w-xs text-[11px] font-semibold text-white/45 sm:text-sm">
              Type a prompt below, or upload an image to edit.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-up`}
            style={{ animationDelay: `${i * 0.05}s` }}>
            {msg.role === 'assistant' && (
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-lg sm:h-8 sm:w-8 sm:text-xs"
                style={glassBubble}>I</div>
            )}
            <div className={`max-w-[88%] sm:max-w-[72%] ${
              msg.role === 'user'
                ? 'rounded-[20px] rounded-br-md px-4 py-3 text-[13px] leading-relaxed shadow-lg sm:px-5 sm:py-3.5 sm:text-sm'
                : 'space-y-2 sm:space-y-3'
            }`}
              style={msg.role === 'user' ? { ...glassBubble, color: '#ffffff' } : undefined}>
              {msg.role === 'user' ? (
                msg.image ? (
                  <div className="space-y-2">
                    <p className="whitespace-pre-wrap break-words text-[11px] opacity-70">{msg.content || '📎 Uploaded image'}</p>
                    <ImageCard image={msg.image} />
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                )
              ) : (
                <>
                  <p className="whitespace-pre-wrap break-words text-[12px] text-white/60 sm:text-sm">{msg.content}</p>
                  {msg.image && <ImageCard image={msg.image} />}
                </>
              )}
            </div>
            {msg.role === 'user' && (
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white/60 shadow-sm sm:h-8 sm:w-8 sm:text-xs"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(14px)' }}>U</div>
            )}
          </div>
        ))}

        {generating && (
          <div className="flex items-center gap-2 animate-fade-up">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-lg sm:h-8 sm:w-8 sm:text-xs animate-pulse-glow"
              style={glassBubble}>I</div>
            <div className="flex items-center gap-2 rounded-[20px] rounded-bl-sm border px-4 py-3 sm:px-5 sm:py-3.5"
              style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(60px)' }}>
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/50 [animation-delay:300ms]" />
              </span>
              <span className="text-[12px] text-white/50 sm:text-sm">Generating...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Fixed bottom input */}
      <div className="sticky bottom-0 -mx-3 px-3 pb-3 pt-4 sm:-mx-5 sm:px-5 sm:pb-4 md:-mx-8 md:px-8">
        <div className="flex items-end gap-1.5 sm:gap-2">
          <div className="sm:hidden"><UploadZone compact /></div>
          <div className="flex-1"><ChatInput onSend={handleSend} disabled={generating} /></div>
        </div>
      </div>
    </div>
  );
}
