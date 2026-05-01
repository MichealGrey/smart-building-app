export interface Building {
  id: string;
  name: string;
  floors: number;
  deviceCount: number;
}

export interface Device {
  id: string;
  name: string;
  type: string;
  typeName: string;
  buildingId: string;
  floor: number;
  status: DeviceStatus;
  lastUpdated: string;
  alerts?: Alert[];
}

export interface Alert {
  id: string;
  deviceId: string;
  deviceName: string;
  buildingId?: string;
  level: AlertLevel;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface WorkOrder {
  id: string;
  title: string;
  description: string;
  deviceId: string;
  deviceName: string;
  status: WorkOrderStatus;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
}

export type DeviceStatus = 'normal' | 'warning' | 'fault' | 'offline';

export type WorkOrderStatus = 'pending' | 'assigned' | 'in_progress' | 'completed';

export type Priority = 'high' | 'medium' | 'low';

export type AlertLevel = 'critical' | 'warning' | 'info';

export interface UserMessage {
  role: 'user';
  content: string;
}

export interface AssistantMessage {
  role: 'assistant';
  content: string | null;
  tool_calls?: ToolCall[];
}

export interface ToolMessage {
  role: 'tool';
  tool_call_id: string;
  content: string;
}

export type ChatMessage = UserMessage | AssistantMessage | ToolMessage;

export interface ToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string;
  };
}

export interface CreateWorkOrderPayload {
  title: string;
  description: string;
  deviceId: string;
  priority: Priority;
}
