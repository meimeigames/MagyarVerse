import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  at: string;
  error?: boolean;
}

interface ChatState {
  messages: ChatMessage[];
  add: (m: Omit<ChatMessage, 'id' | 'at'>) => string;
  update: (id: string, patch: Partial<ChatMessage>) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

/** История чата с ИИ-преподавателем (хранится локально, последние 100 сообщений). */
export const useChat = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      add: (m) => {
        const id = uid();
        set((s) => ({ messages: [...s.messages, { ...m, id, at: new Date().toISOString() }].slice(-100) }));
        return id;
      },
      update: (id, patch) => set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
      remove: (id) => set((s) => ({ messages: s.messages.filter((m) => m.id !== id) })),
      clear: () => set({ messages: [] }),
    }),
    { name: 'magyarverse:chat', storage: createJSONStorage(() => localStorage) },
  ),
);
