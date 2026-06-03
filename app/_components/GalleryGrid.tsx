'use client';

import { useApp } from '../_lib/AppContext';
import ImageCard from './ImageCard';
import Link from 'next/link';

const glassBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.26)',
  backdropFilter: 'blur(42px)',
  WebkitBackdropFilter: 'blur(42px)',
  border: '1px solid rgba(255,255,255,0.4)',
};

export default function GalleryGrid() {
  const { images, deleteImage } = useApp();

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center sm:py-20">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-lg sm:h-16 sm:w-16 sm:text-4xl"
          style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(48px)', border: '1px solid rgba(255,255,255,0.12)' }}>🖼️</div>
        <p className="text-base font-semibold text-white sm:text-lg">Gallery is empty</p>
        <p className="mt-1 mb-5 max-w-xs text-[11px] text-white/40 sm:text-sm">
          Images you generate or upload will appear here. Go make your first one!
        </p>
        <Link href="/chat" className="rounded-full px-6 py-3 text-sm font-bold transition-all active:scale-[0.96]"
          style={{ ...glassBtn, color: '#ffffff' }}>Open Studio</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
      {images.map((img, i) => (
        <div key={img.id} className="animate-fade-up" style={{ animationDelay: `${i * 0.04}s` }}>
          <ImageCard image={img} showActions onDelete={deleteImage} />
        </div>
      ))}
    </div>
  );
}
