import React from 'react';
import { Drawer, Descriptions, Button, List, Tag, Spin } from 'antd';
import { useWorkOrderStore } from '../../stores/useWorkOrderStore';
import type { Device } from '../../types';
import { ALERT_LEVEL_MAP } from '../../utils/constants';
import StatusTag from '../../components/StatusTag';

interface DeviceDetailDrawerProps {
  device: Device | null;
  loading: boolean;
  onClose: () => void;
}

const DeviceDetailDrawer: React.FC<DeviceDetailDrawerProps> = ({
  device,
  loading,
  onClose,
}) => {
  const handleCreateWorkOrder = async () => {
    if (!device) return;
    await useWorkOrderStore.getState().createWorkOrder({
      title: `${device.name}维修工单`,
      description: `${device.buildingId}栋${device.name}需要维修`,
      deviceId: device.id,
      priority: device.status === 'fault' ? 'high' : 'medium',
    });
  };

  return (
    <Drawer
      title={device ? `${device.name} · ${device.buildingId}-${device.floor < 0 ? `B${Math.abs(device.floor)}` : `${device.floor}F`}` : '设备详情'}
      open={!!device}
      onClose={onClose}
      width={480}
    >
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div>
      ) : device ? (
        <>
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="类型">{device.typeName}</Descriptions.Item>
            <Descriptions.Item label="状态"><StatusTag status={device.status} /></Descriptions.Item>
            <Descriptions.Item label="最后更新">
              {new Date(device.lastUpdated).toLocaleString('zh-CN')}
            </Descriptions.Item>
          </Descriptions>

          {device.alerts && device.alerts.length > 0 && (
            <>
              <h4 style={{ margin: '24px 0 12px' }}>最近告警</h4>
              <List
                size="small"
                dataSource={device.alerts}
                renderItem={(alert) => {
                  const levelConfig = ALERT_LEVEL_MAP[alert.level];
                  return (
                    <List.Item>
                      <Tag color={levelConfig.color}>{levelConfig.label}</Tag>
                      <span style={{ flex: 1, marginLeft: 8 }}>{alert.message}</span>
                      <span style={{ fontSize: 12, color: '#999' }}>
                        {new Date(alert.timestamp).toLocaleTimeString('zh-CN')}
                      </span>
                    </List.Item>
                  );
                }}
              />
            </>
          )}

          <Button
            type="primary"
            block
            style={{ marginTop: 24 }}
            onClick={handleCreateWorkOrder}
          >
            创建工单
          </Button>
        </>
      ) : null}
    </Drawer>
  );
};

export default DeviceDetailDrawer;
