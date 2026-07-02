import { create } from 'zustand';
import type { ChatMessage } from '@/types';
import { mockChatMessages } from '@/mocks/data';

interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  sendMessage: (content: string) => void;
  addMessage: (message: ChatMessage) => void;
  setTyping: (typing: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: mockChatMessages,
  isTyping: false,

  sendMessage: (content) => {
    const userMsg: ChatMessage = {
      id: `m${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    set((s) => ({ messages: [...s.messages, userMsg], isTyping: true }));

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `m${Date.now() + 1}`,
        role: 'assistant',
        content: "Based on your wardrobe and today's weather, I'd recommend a light, breathable outfit. Your linen shirt pairs beautifully with slim chinos.",
        timestamp: new Date().toISOString(),
      };
      set((s) => ({ messages: [...s.messages, aiMsg], isTyping: false }));
    }, 1500);
  },

  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),

  setTyping: (typing) => set({ isTyping: typing }),
}));
