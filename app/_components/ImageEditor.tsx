'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useApp } from '../_lib/AppContext';
import type { GeneratedImage, ImageEdit } from '../_lib/types';

interface Props { image: GeneratedImage; onClose: () => void; }

const TOOLS = [
  { type: 'brightness' as const, label: 'Br', min: 0, max: 200, def: 100, unit: '%' },
  { type: 'contrast' as const,   label: 'Ct', min: 0, max: 200, def: 100, unit: '%' },
  { type: 'saturate' as const,   label: 'St', min: 0, max: 200, def: 100, unit: '%' },
  { type: 'blur' as const,       label: 'Bl', min: 0, max: 10,  def: 0,   unit: 'px' },
];

const glassBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.4)',
  backdropFilter: 'blur(60px)',
  WebkitBackdropFilter: 'blur(60px)',
  border: '1px solid rgba(255,255,255,0.2)',
};

export default function ImageEditor({ image, onClose }: Props) {
  const { updateImage } = useApp();
  const [edits, setEdits] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    TOOLS.forEach((t) => (init[t.type] = t.def));
    image.edits.forEach((e) => (init[e.type] = e.value));
    return init;
  });
  const [imgError, setImgError] = useState(false);

  const filterStyle = TOOLS.map((t) => {
    const v = edits[t.type]; if (v === t.def) return '';
    switch (t.type) {
      case 'brightness': return `brightness(${v}%)`;
      case 'contrast':   return `contrast(${v}%)`;
      case 'saturate':   return `saturate(${v}%)`;
      case 'blur':       return `blur(${v}px)`;
      default:           return '';
    }
  }).filter(Boolean).join(' ');

  const hasChanges = TOOLS.some((t) => edits[t.type] !== t.def);

  const save = () => {
    const newEdits: ImageEdit[] = TOOLS.filter((t) => edits[t.type] !== t.def)
      .map((t) => ({ id: `${Date.now()}-${t.type}`, type: t.type, value: edits[t.type], appliedAt: Date.now() }));
    updateImage(image.id, { edits: newEdits }); onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
      <div className="absolute inset-0 animate-fade-in" style={{ background: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(14px)' }} onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg animate-slide-up sm:animate-scale-in rounded-t-3xl sm:rounded-3xl border shadow-2xl max-h-[90dvh] overflow-y-auto p-4 sm:p-6"
        style={{ background: 'rgba(0,0,0,0.12)', backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)', borderColor: 'rgba(255,255,255,0.1)' }}>
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h3 className="text-base font-bold text-white sm:text-lg">Edit Image</h3>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full border text-white/55 transition-all hover:text-white"
            style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.12)' }}>✕</button>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-2xl mb-4 bg-black/20">
          {imgError ? (
            <div className="flex h-full items-center justify-center text-xs text-white/35">Image unavailable</div>
          ) : (
            <Image src={image.url} alt={image.prompt} fill className="object-cover"
              style={{ filter: filterStyle || undefined }} sizes="512px" onError={() => setImgError(true)} />
          )}
        </div>

        <div className="space-y-3 sm:space-y-4 mb-4">
          {TOOLS.map((t) => (
            <div key={t.type} className="flex items-center gap-3">
              <span className="w-7 text-center text-[10px] font-bold uppercase tracking-wider text-white/45 sm:text-[11px]">{t.label}</span>
              <input type="range" min={t.min} max={t.max} value={edits[t.type]}
                onChange={(e) => setEdits((p) => ({ ...p, [t.type]: Number(e.target.value) }))}
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/12" />
              <span className="w-10 text-right text-[10px] tabular-nums text-white/45 sm:text-xs">{edits[t.type]}{t.unit}</span>
            </div>
          ))}
        </div>

        <p className="line-clamp-1 text-[10px] text-white/25 mb-4 sm:text-[11px]">{image.prompt}</p>

        <div className="flex gap-2">
          <button onClick={() => TOOLS.forEach((t) => setEdits((p) => ({ ...p, [t.type]: t.def })))} disabled={!hasChanges}
            className="flex-1 rounded-full px-4 py-3 text-xs font-semibold transition-all disabled:opacity-20"
            style={{ ...glassBtn, color: '#ffffff' }}>
            Reset
          </button>
          <button onClick={save}
            className="flex-1 rounded-full px-4 py-3 text-xs font-bold transition-all active:scale-[0.96]"
            style={{ ...glassBtn, color: '#ffffff' }}>
            Save edits
          </button>
        </div>
      </div>
    </div>
  );
}
