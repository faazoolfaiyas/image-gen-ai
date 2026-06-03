export interface GeneratedImage {
  id: string;
  prompt: string;
  url: string;
  createdAt: number;
  edits: ImageEdit[];
  source: 'generated' | 'uploaded';
  originalName?: string;
}

export interface ImageEdit {
  id: string;
  type: 'brightness' | 'contrast' | 'saturate' | 'blur';
  value: number;
  appliedAt: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: GeneratedImage;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}
