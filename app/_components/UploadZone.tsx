'use client';

import { useState, useRef, useCallback, type DragEvent, type ChangeEvent } from 'react';
import { useApp } from '../_lib/AppContext';

let _id = Date.now();
const uid = () => `upload-${++_id}`;
interface Props { compact?: boolean; onUploaded?: () => void; }

const glassBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.2)',
  backdropFilter: 'blur(60px)',
  WebkitBackdropFilter: 'blur(60px)',
  border: '1px solid rgba(255,255,255,0.18)',
};

export default function UploadZone({ compact, onUploaded }: Props) {
  const { addImage } = useApp();
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(async (files: FileList | File[]) => {
    setError('');
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) { setError('Please select image files only.'); return; }
    if (imageFiles.length > 10) { setError('Max 10 images at once.'); return; }
    setUploading(true);
    for (const file of imageFiles) {
      const url = await readFileAsDataURL(file);
      addImage({ id: uid(), prompt: file.name, url, createdAt: Date.now(), edits: [], source: 'uploaded', originalName: file.name });
    }
    setUploading(false); onUploaded?.();
  }, [addImage, onUploaded]);

  const handleDrop = (e: DragEvent) => { e.preventDefault(); setDragging(false); if (e.dataTransfer.files.length) processFiles(e.dataTransfer.files); };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => { if (e.target.files?.length) processFiles(e.target.files); if (fileRef.current) fileRef.current.value = ''; };

  if (compact) {
    return (
      <>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleChange} />
        <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/45 transition-all hover:text-white disabled:opacity-25 sm:h-10 sm:w-10"
          style={glassBtn} title="Upload images">
          {uploading ? (
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
              <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" fill="currentColor" className="opacity-75" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          )}
        </button>
      </>
    );
  }

  return (
    <div>
      <div
        onDrop={handleDrop} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
        onClick={() => fileRef.current?.click()}
        className="relative cursor-pointer rounded-3xl border-2 border-dashed p-6 text-center transition-all duration-200 sm:p-10"
        style={{
          background: dragging ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(60px)', borderColor: dragging ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.12)',
          transform: dragging ? 'scale(1.01)' : 'scale(1)',
        }}>
        <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleChange} />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <svg className="h-8 w-8 animate-spin text-white" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
              <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" fill="currentColor" className="opacity-75" />
            </svg>
            <span className="text-sm font-medium text-white/55">Uploading...</span>
          </div>
        ) : (
          <>
            <div className="mb-3 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-lg sm:h-16 sm:w-16 sm:text-3xl"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(60px)' }}>📁</div>
            </div>
            <p className="text-sm font-semibold text-white/80 sm:text-base">Drop images here or <span className="text-white">browse</span></p>
            <p className="mt-1 text-[11px] text-white/35 sm:text-xs">PNG, JPG, WebP · up to 10 files</p>
          </>
        )}
      </div>
      {error && (
        <p className="mt-2 rounded-2xl px-4 py-2.5 text-[11px] font-medium text-red-200"
          style={{ background: 'rgba(255,80,80,0.12)', backdropFilter: 'blur(14px)' }}>{error}</p>
      )}
    </div>
  );
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject; reader.readAsDataURL(file);
  });
}
