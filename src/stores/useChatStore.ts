import { create } from 'zustand';
import type { ChatMessage, AssistantMessage } from '../types';
import { sendMessage, executeToolCall } from '../api/chat';

interface ChatState {
  messages: ChatMessage[];
  loading: boolean;
  toolCallStatus: Record<string, 'pending' | 'done' | 'error'>;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  loading: false,
  toolCallStatus: {},
  error: null,

  sendMessage: async (content) => {
    const userMessage: ChatMessage = { role: 'user', content };
    const currentMessages = [...get().messages, userMessage];
    set({ messages: currentMessages, loading: true, error: null });

    try {
      const response: AssistantMessage = await sendMessage(currentMessages);

      if (response.content) {
        set((state) => ({
          messages: [...state.messages, response],
          loading: false,
        }));
        return;
      }

      if (response.tool_calls && response.tool_calls.length > 0) {
        const assistantMsg: ChatMessage = {
          role: 'assistant',
          content: null,
          tool_calls: response.tool_calls,
        };
        const messagesWithAssistant = [...currentMessages, assistantMsg];
        set({ messages: messagesWithAssistant });

        const toolResults: ChatMessage[] = [];

        for (const toolCall of response.tool_calls) {
          set((state) => ({
            toolCallStatus: { ...state.toolCallStatus, [toolCall.id]: 'pending' },
          }));

          const result = await executeToolCall(toolCall);
          const toolMessage: ChatMessage = {
            role: 'tool',
            tool_call_id: toolCall.id,
            content: result,
          };
          toolResults.push(toolMessage);

          set((state) => ({
            toolCallStatus: { ...state.toolCallStatus, [toolCall.id]: 'done' },
          }));
        }

        const messagesWithTools = [...messagesWithAssistant, ...toolResults];
        set({ messages: messagesWithTools });

        const finalResponse = await sendMessage(messagesWithTools);
        set((state) => ({
          messages: [...state.messages, finalResponse],
          loading: false,
        }));
        return;
      }

      set({ loading: false });
    } catch {
      set((state) => ({
        loading: false,
        error: '请求失败，请稍后重试',
        messages: state.messages,
      }));
    }
  },

  clearMessages: () =>
    set({ messages: [], loading: false, toolCallStatus: {}, error: null }),
}));
