'use client';

import { useState, useCallback } from 'react';
import type { GeneratedImage, ChatMessage, User } from './types';

// ── Simple in-memory state (no backend yet) ──────────────────────────

let _user: User | null = null;
let _images: GeneratedImage[] = [];
let _messages: ChatMessage[] = [];

// ── React-friendly hook ──────────────────────────────────────────────

export function useAppStore() {
  const [user, setUser] = useState<User | null>(_user);
  const [images, setImages] = useState<GeneratedImage[]>(_images);
  const [messages, setMessages] = useState<ChatMessage[]>(_messages);

  const signIn = useCallback((name: string, email: string) => {
    _user = { name, email };
    setUser(_user);
  }, []);

  const signUp = useCallback((name: string, email: string) => {
    _user = { name, email };
    setUser(_user);
  }, []);

  const signOut = useCallback(() => {
    _user = null;
    _images = [];
    _messages = [];
    setUser(null);
    setImages([]);
    setMessages([]);
  }, []);

  const addMessage = useCallback((msg: ChatMessage) => {
    _messages = [..._messages, msg];
    setMessages(_messages);
  }, []);

  const addImage = useCallback((img: GeneratedImage) => {
    _images = [img, ..._images];
    setImages(_images);
    return img;
  }, []);

  const updateImage = useCallback((id: string, updates: Partial<GeneratedImage>) => {
    _images = _images.map((img) => (img.id === id ? { ...img, ...updates } : img));
    setImages(_images);
  }, []);

  const deleteImage = useCallback((id: string) => {
    _images = _images.filter((img) => img.id !== id);
    setImages(_images);
  }, []);

  return {
    user,
    images,
    messages,
    signIn,
    signUp,
    signOut,
    addMessage,
    addImage,
    updateImage,
    deleteImage,
  };
}
