import { client } from './client';
import type { ChatMessage, AssistantMessage, ToolCall } from '../types';
import { fetchDevices } from './devices';
import { fetchAlerts } from './alerts';
import { createWorkOrder } from './workOrders';

export async function sendMessage(
  messages: ChatMessage[],
): Promise<AssistantMessage> {
  return client<AssistantMessage>('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ messages }),
  });
}

async function executeQueryDevices(args: string): Promise<unknown[]> {
  const parsed = JSON.parse(args);
  return fetchDevices({
    buildingId: parsed.buildingId,
    status: parsed.status,
    type: parsed.type,
  });
}

async function executeQueryAlerts(args: string): Promise<unknown[]> {
  const parsed = JSON.parse(args);
  return fetchAlerts({
    buildingId: parsed.buildingId,
    level: parsed.level,
  });
}

async function executeCreateWorkOrder(args: string): Promise<unknown> {
  const parsed = JSON.parse(args);
  return createWorkOrder({
    title: parsed.title,
    description: parsed.description || '',
    deviceId: parsed.deviceId,
    priority: parsed.priority || 'medium',
  });
}

const TOOL_EXECUTORS: Record<
  string,
  (args: string) => Promise<unknown>
> = {
  query_devices: executeQueryDevices,
  query_alerts: executeQueryAlerts,
  create_work_order: executeCreateWorkOrder,
};

export async function executeToolCall(toolCall: ToolCall): Promise<string> {
  const executor = TOOL_EXECUTORS[toolCall.function.name];
  if (!executor) {
    return JSON.stringify({ error: `Unknown tool: ${toolCall.function.name}` });
  }
  try {
    const result = await executor(toolCall.function.arguments);
    return JSON.stringify(result);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Tool execution failed';
    return JSON.stringify({ error: message });
  }
}
