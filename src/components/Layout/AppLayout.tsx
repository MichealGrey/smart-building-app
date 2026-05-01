import React, { useState, useRef, useEffect } from 'react';
import { Button, Spin, Tabs } from 'antd';
import { RobotOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useChatStore } from '../../stores/useChatStore';
import ChatMessages from '../../pages/Chat/ChatMessages';
import ChatInput from '../../pages/Chat/ChatInput';
import Sidebar from './Sidebar';

const AIChatPanel: React.FC = () => {
  const { messages, loading, sendMessage } = useChatStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div
      style={{
        width: 360,
        height: '100%',
        borderLeft: '1px solid #f0f0f0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
      }}
    >
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontWeight: 600,
        }}
      >
        <RobotOutlined style={{ fontSize: 18 }} />
        AI 助手
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>
            <RobotOutlined style={{ fontSize: 48, color: '#d9d9d9', marginBottom: 16, display: 'block' }} />
            <div>你好！我可以帮你：</div>
            <div style={{ marginTop: 8, fontSize: 13, lineHeight: 2 }}>
              · 查询设备状态<br />
              · 查看告警信息<br />
              · 创建维修工单
            </div>
          </div>
        )}
        <ChatMessages messages={messages} />
        {loading && (
          <div style={{ textAlign: 'center', padding: 12 }}>
            <Spin size="small" />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSend={sendMessage} disabled={loading} />
    </div>
  );
};

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const activeKey = location.pathname === '/work-orders' ? '/work-orders' : '/';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', minWidth: 1280 }}>
      <div
        style={{
          height: 56,
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          background: '#fff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <span style={{ fontWeight: 700, fontSize: 18 }}>🏢 星汇智慧空间</span>
          <Tabs
            activeKey={activeKey}
            onChange={(key) => navigate(key)}
            items={[
              { key: '/', label: '设备看板' },
              { key: '/work-orders', label: '工单管理' },
            ]}
            style={{ marginBottom: 0 }}
          />
        </div>
        <Button
          type={aiPanelOpen ? 'primary' : 'default'}
          icon={<RobotOutlined />}
          onClick={() => setAiPanelOpen(!aiPanelOpen)}
        >
          AI 助手
        </Button>
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, overflow: 'auto', background: '#f5f5f5' }}>{children}</div>
        {aiPanelOpen && <AIChatPanel />}
      </div>
    </div>
  );
};

export default AppLayout;
