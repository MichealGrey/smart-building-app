import React from 'react';
import { Tag } from 'antd';
import type { ToolCall } from '../../types';

interface ToolCallCardProps {
  toolCall: ToolCall;
  status: 'pending' | 'done' | 'error';
  result?: string;
}

const ToolCallCard: React.FC<ToolCallCardProps> = ({ toolCall, status, result }) => {
  let args: Record<string, string> = {};
  try {
    args = JSON.parse(toolCall.function.arguments);
  } catch {
    // ignore
  }

  let resultCount = 0;
  if (result) {
    try {
      const parsed = JSON.parse(result);
      if (Array.isArray(parsed)) resultCount = parsed.length;
    } catch {
      // ignore
    }
  }

  return (
    <div
      style={{
        background: '#f6f8fa',
        border: '1px solid #e1e4e8',
        borderRadius: 8,
        padding: '12px 16px',
        margin: '8px 0',
        fontSize: 13,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span>🔧 调用工具</span>
        <Tag>{toolCall.function.name}</Tag>
        {status === 'pending' && <Tag color="processing">查询中...</Tag>}
        {status === 'done' && <Tag color="success">完成</Tag>}
        {status === 'error' && <Tag color="error">失败</Tag>}
      </div>
      {Object.keys(args).length > 0 && (
        <div style={{ color: '#666', marginBottom: 8 }}>
          {Object.entries(args).map(([key, val]) => (
            <div key={key}>
              {key}: "{val}"
            </div>
          ))}
        </div>
      )}
      {status === 'done' && resultCount > 0 && (
        <div style={{ borderTop: '1px solid #e1e4e8', paddingTop: 8, color: '#52c41a' }}>
          ✅ 返回 {resultCount} 条结果
        </div>
      )}
    </div>
  );
};

export default ToolCallCard;
