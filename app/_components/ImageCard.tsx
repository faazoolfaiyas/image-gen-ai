'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GeneratedImage } from '../_lib/types';
import ImageEditor from './ImageEditor';

interface Props { image: GeneratedImage; showActions?: boolean; onDelete?: (id: string) => void; }

const glassBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.2)',
  backdropFilter: 'blur(48px)',
  WebkitBackdropFilter: 'blur(48px)',
  border: '1px solid rgba(255,255,255,0.18)',
};

export default function ImageCard({ image, showActions = true, onDelete }: Props) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const filterStyle = image.edits.reduce((acc, edit) => {
    switch (edit.type) {
      case 'brightness': return `${acc} brightness(${edit.value}%)`;
      case 'contrast':   return `${acc} contrast(${edit.value}%)`;
      case 'saturate':   return `${acc} saturate(${edit.value}%)`;
      case 'blur':       return `${acc} blur(${edit.value}px)`;
      default:           return acc;
    }
  }, '');

  return (
    <>
      <div className="group relative overflow-hidden rounded-2xl border shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:rounded-3xl"
        style={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(42px)' }}>
        <div className="relative aspect-square w-full overflow-hidden">
          {!loaded && !imgError && (
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:400%_100%] animate-shimmer" />
          )}
          {imgError ? (
            <div className="flex h-full w-full items-center justify-center"><span className="text-[10px] text-white/35">Failed to load</span></div>
          ) : (
            <Image src={image.url} alt={image.prompt} fill className={`object-cover transition-all duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              style={{ filter: filterStyle || undefined }} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              onLoad={() => setLoaded(true)} onError={() => setImgError(true)} />
          )}
          <div className="absolute top-2 left-2 flex gap-1.5">
            {image.source === 'uploaded' && (
              <span className="rounded-full px-2 py-0.5 text-[9px] font-bold text-white backdrop-blur sm:text-[10px]"
                style={{ background: 'rgba(139,92,246,0.55)' }}>📎 Upload</span>
            )}
          </div>
          {image.edits.length > 0 && (
            <span className="absolute top-2 right-2 rounded-full px-2 py-0.5 text-[9px] font-bold text-white backdrop-blur sm:text-[10px]"
              style={{ background: 'rgba(255,255,255,0.18)' }}>{image.edits.length}</span>
          )}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-200 group-hover:opacity-100"
            style={{ background: 'rgba(0,0,0,0.05)', backdropFilter: 'blur(6px)' }}>
            <button onClick={(e) => { e.preventDefault(); setEditorOpen(true); }}
              className="rounded-full px-4 py-2 text-xs font-semibold text-orange-900 shadow-xl transition-transform hover:scale-105 sm:text-sm sm:px-5 sm:py-2.5"
              style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(60px)' }}>✏️ Edit</button>
          </div>
        </div>

        <div className="p-2.5 sm:p-3.5">
          <p className="line-clamp-2 text-[11px] leading-relaxed text-white/70 sm:text-xs">{image.originalName || image.prompt}</p>
          <p className="mt-1 text-[9px] text-white/30 sm:text-[10px]">
            {new Date(image.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
          {showActions && (
            <div className="mt-2.5 flex gap-1.5 sm:gap-2">
              <button onClick={() => setEditorOpen(true)}
                className="flex-1 rounded-full px-3 py-2 text-[10px] font-semibold transition-all hover:text-white sm:px-4 sm:text-xs"
                style={{ ...glassBtn, color: '#ffffff' }}>Edit</button>
              <a href={image.url} download={image.originalName || `${image.prompt.slice(0, 20)}.png`} target="_blank" rel="noopener noreferrer"
                className="flex-1 rounded-full px-3 py-2 text-center text-[10px] font-semibold transition-all hover:text-white sm:px-4 sm:text-xs"
                style={{ ...glassBtn, color: '#ffffff' }}>Download</a>
              {onDelete && (
                <button onClick={() => onDelete(image.id)}
                  className="rounded-full px-2.5 py-2 text-[10px] font-semibold text-red-300 transition-all hover:text-red-200 sm:px-3 sm:text-xs"
                  style={{ background: 'rgba(255,100,100,0.12)', border: '1px solid rgba(255,100,100,0.18)', backdropFilter: 'blur(60px)' }}
                  aria-label="Delete">✕</button>
              )}
            </div>
          )}
        </div>
      </div>
      {editorOpen && <ImageEditor image={image} onClose={() => setEditorOpen(false)} />}
    </>
  );
}
