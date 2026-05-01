import type { DeviceStatus, WorkOrderStatus, Priority, AlertLevel } from '../types';

export const DEVICE_STATUS_MAP: Record<DeviceStatus, { label: string; color: string }> = {
  normal: { label: '正常', color: 'green' },
  warning: { label: '告警', color: 'orange' },
  fault: { label: '故障', color: 'red' },
  offline: { label: '离线', color: 'default' },
};

export const WORK_ORDER_STATUS_MAP: Record<WorkOrderStatus, { label: string; color: string }> = {
  pending: { label: '待派单', color: 'default' },
  assigned: { label: '已派单', color: 'blue' },
  in_progress: { label: '处理中', color: 'orange' },
  completed: { label: '已完成', color: 'green' },
};

export const PRIORITY_MAP: Record<Priority, { label: string; color: string }> = {
  high: { label: '高', color: 'red' },
  medium: { label: '中', color: 'orange' },
  low: { label: '低', color: 'blue' },
};

export const ALERT_LEVEL_MAP: Record<AlertLevel, { label: string; color: string }> = {
  critical: { label: '严重', color: 'red' },
  warning: { label: '警告', color: 'orange' },
  info: { label: '信息', color: 'blue' },
};

export const DEVICE_TYPE_OPTIONS = [
  { label: '全部', value: '' },
  { label: '电梯', value: 'elevator' },
  { label: '空调', value: 'hvac' },
  { label: '水泵', value: 'pump' },
  { label: '照明', value: 'lighting' },
  { label: '消防', value: 'fire_pressure' },
];

export const WORK_ORDER_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '待派单', value: 'pending' },
  { label: '已派单', value: 'assigned' },
  { label: '处理中', value: 'in_progress' },
  { label: '已完成', value: 'completed' },
];

export const STATUS_FILTER_OPTIONS: { label: string; value: DeviceStatus | '' }[] = [
  { label: '全部', value: '' },
  { label: '正常', value: 'normal' },
  { label: '告警', value: 'warning' },
  { label: '故障', value: 'fault' },
  { label: '离线', value: 'offline' },
];

export const VALID_TRANSITIONS: Record<WorkOrderStatus, WorkOrderStatus[]> = {
  pending: ['assigned'],
  assigned: ['in_progress'],
  in_progress: ['completed'],
  completed: [],
};
