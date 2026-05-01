import React from 'react';
import type { ChatMessage } from '../../types';
import { useChatStore } from '../../stores/useChatStore';
import ToolCallCard from './ToolCallCard';

interface ChatMessagesProps {
  messages: ChatMessage[];
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages }) => {
  const { toolCallStatus } = useChatStore();

  return (
    <>
      {messages.map((msg, idx) => {
        if (msg.role === 'user') {
          return (
            <div key={idx} style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
              <div
                style={{
                  background: '#1890ff',
                  color: '#fff',
                  padding: '8px 14px',
                  borderRadius: '12px 12px 2px 12px',
                  maxWidth: '80%',
                  fontSize: 14,
                  lineHeight: 1.6,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {msg.content}
              </div>
            </div>
          );
        }

        if (msg.role === 'assistant') {
          if (msg.content) {
            return (
              <div key={idx} style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 12 }}>
                <div
                  style={{
                    background: '#f0f0f0',
                    padding: '8px 14px',
                    borderRadius: '12px 12px 12px 2px',
                    maxWidth: '85%',
                    fontSize: 14,
                    lineHeight: 1.6,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {msg.content}
                </div>
              </div>
            );
          }

          if (msg.tool_calls) {
            return (
              <div key={idx}>
                {msg.tool_calls.map((tc) => (
                  <ToolCallCard
                    key={tc.id}
                    toolCall={tc}
                    status={toolCallStatus[tc.id] || 'pending'}
                  />
                ))}
              </div>
            );
          }
        }

        if (msg.role === 'tool') {
          return null;
        }

        return null;
      })}
    </>
  );
};

export default ChatMessages;
