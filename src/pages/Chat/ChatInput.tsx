import React, { useState } from 'react';
import { Input, Button } from 'antd';
import { SendOutlined } from '@ant-design/icons';

interface ChatInputProps {
  onSend: (content: string) => void;
  disabled: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [value, setValue] = useState('');

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  return (
    <div
      style={{
        borderTop: '1px solid #f0f0f0',
        padding: '12px 16px',
        display: 'flex',
        gap: 8,
      }}
    >
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onPressEnter={handleSend}
        placeholder="请输入问题..."
        disabled={disabled}
        style={{ flex: 1 }}
      />
      <Button
        type="primary"
        icon={<SendOutlined />}
        onClick={handleSend}
        disabled={disabled || !value.trim()}
      />
    </div>
  );
};

export default ChatInput;
