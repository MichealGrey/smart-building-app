import React from 'react';
import { Tag } from 'antd';
import type { DeviceStatus } from '../../types';
import { DEVICE_STATUS_MAP } from '../../utils/constants';

interface StatusTagProps {
  status: DeviceStatus;
}

const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const config = DEVICE_STATUS_MAP[status];
  return <Tag color={config.color}>{config.label}</Tag>;
};

export default StatusTag;
