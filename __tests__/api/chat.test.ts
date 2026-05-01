import { describe, it, expect, vi, beforeEach } from 'vitest';
import { sendMessage, executeToolCall } from '../../src/api/chat';
import type { ChatMessage, ToolCall } from '../../src/types';

vi.mock('../../src/api/client', () => ({
  client: vi.fn(),
}));

vi.mock('../../src/api/devices', () => ({
  fetchDevices: vi.fn(),
}));

vi.mock('../../src/api/alerts', () => ({
  fetchAlerts: vi.fn(),
}));

vi.mock('../../src/api/workOrders', () => ({
  createWorkOrder: vi.fn(),
}));

import { client } from '../../src/api/client';
import { fetchDevices } from '../../src/api/devices';
import { fetchAlerts } from '../../src/api/alerts';
import { createWorkOrder } from '../../src/api/workOrders';

describe('chat API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should send message and get assistant response', async () => {
    const mockResponse = {
      role: 'assistant',
      content: '你好！我可以帮你查询设备状态。',
    };
    (client as ReturnType<typeof vi.fn>).mockResolvedValue(mockResponse);

    const messages: ChatMessage[] = [{ role: 'user', content: '你好' }];
    const result = await sendMessage(messages);

    expect(result.content).toBe('你好！我可以帮你查询设备状态。');
    expect(client).toHaveBeenCalledWith('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ messages }),
    });
  });

  it('should execute query_devices tool call', async () => {
    const mockDevices = [
      { id: 'hvac_008', name: '空调_008', status: 'fault' },
    ];
    (fetchDevices as ReturnType<typeof vi.fn>).mockResolvedValue(mockDevices);

    const toolCall: ToolCall = {
      id: 'call_abc123',
      type: 'function',
      function: {
        name: 'query_devices',
        arguments: '{"buildingId":"B3","status":"fault"}',
      },
    };

    const result = await executeToolCall(toolCall);
    const parsed = JSON.parse(result);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].id).toBe('hvac_008');
  });

  it('should execute query_alerts tool call', async () => {
    const mockAlerts = [{ id: 'alt_001', level: 'critical' }];
    (fetchAlerts as ReturnType<typeof vi.fn>).mockResolvedValue(mockAlerts);

    const toolCall: ToolCall = {
      id: 'call_def456',
      type: 'function',
      function: {
        name: 'query_alerts',
        arguments: '{"buildingId":"B3"}',
      },
    };

    const result = await executeToolCall(toolCall);
    const parsed = JSON.parse(result);
    expect(parsed).toHaveLength(1);
  });

  it('should handle unknown tool', async () => {
    const toolCall: ToolCall = {
      id: 'call_unknown',
      type: 'function',
      function: {
        name: 'unknown_tool',
        arguments: '{}',
      },
    };

    const result = await executeToolCall(toolCall);
    const parsed = JSON.parse(result);
    expect(parsed.error).toContain('Unknown tool');
  });

  it('should handle tool execution error', async () => {
    (fetchDevices as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('Network error'));

    const toolCall: ToolCall = {
      id: 'call_err',
      type: 'function',
      function: {
        name: 'query_devices',
        arguments: '{}',
      },
    };

    const result = await executeToolCall(toolCall);
    const parsed = JSON.parse(result);
    expect(parsed.error).toBe('Network error');
  });
});
