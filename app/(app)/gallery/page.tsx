'use client';

import { useState } from 'react';
import GalleryGrid from '../../_components/GalleryGrid';
import UploadZone from '../../_components/UploadZone';

const glassBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.4)',
  backdropFilter: 'blur(22px)',
  WebkitBackdropFilter: 'blur(22px)',
  border: '1px solid rgba(255,255,255,0.2)',
};

export default function GalleryPage() {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white sm:text-2xl">Gallery</h1>
          <p className="text-[11px] text-white/45 sm:text-sm">Browse, edit, and download your images.</p>
        </div>
        <button
          onClick={() => setShowUpload(!showUpload)}
          className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-3 sm:text-sm"
          style={showUpload
            ? { ...glassBtn, color: '#ffffff' }
            : { ...glassBtn, color: '#ffffff', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }
          }>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          {showUpload ? 'Hide' : 'Upload'}
        </button>
      </div>
      {showUpload && (
        <div className="mb-4 animate-fade-up sm:mb-6"><UploadZone onUploaded={() => setShowUpload(false)} /></div>
      )}
      <GalleryGrid />
    </div>
  );
}
