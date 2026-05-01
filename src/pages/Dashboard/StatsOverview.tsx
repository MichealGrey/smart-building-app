import React from 'react';
import { Card, Row, Col } from 'antd';
import {
  TeamOutlined,
  CloudOutlined,
  ExperimentOutlined,
  BulbOutlined,
  FireOutlined,
} from '@ant-design/icons';
import type { Device } from '../../types';
import { DEVICE_STATUS_MAP } from '../../utils/constants';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  elevator: <TeamOutlined style={{ fontSize: 24, color: '#1890ff' }} />,
  hvac: <CloudOutlined style={{ fontSize: 24, color: '#52c41a' }} />,
  pump: <ExperimentOutlined style={{ fontSize: 24, color: '#722ed1' }} />,
  lighting: <BulbOutlined style={{ fontSize: 24, color: '#faad14' }} />,
  fire_pressure: <FireOutlined style={{ fontSize: 24, color: '#ff4d4f' }} />,
};

const TYPE_NAMES: Record<string, string> = {
  elevator: '电梯',
  hvac: '空调',
  pump: '水泵',
  lighting: '照明',
  fire_pressure: '消防',
};

interface StatsOverviewProps {
  devices: Device[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ devices }) => {
  const typeGroups: Record<string, Device[]> = {};
  devices.forEach((d) => {
    if (!typeGroups[d.type]) typeGroups[d.type] = [];
    typeGroups[d.type].push(d);
  });

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      {Object.entries(TYPE_NAMES).map(([type, name]) => {
        const group = typeGroups[type] || [];
        const statusCounts: Record<string, number> = {};
        group.forEach((d) => {
          statusCounts[d.status] = (statusCounts[d.status] || 0) + 1;
        });

        return (
          <Col key={type} xs={24} sm={12} md={8} lg={4}>
            <Card size="small" hoverable>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {TYPE_ICONS[type]}
                <div>
                  <div style={{ fontWeight: 600 }}>{name}</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{group.length}台</div>
                </div>
              </div>
              <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap', fontSize: 12 }}>
                {Object.entries(statusCounts).map(([status, count]) => (
                  <span key={status} style={{ color: DEVICE_STATUS_MAP[status as keyof typeof DEVICE_STATUS_MAP]?.color || '#999' }}>
                    {DEVICE_STATUS_MAP[status as keyof typeof DEVICE_STATUS_MAP]?.label || status}: {count}
                  </span>
                ))}
              </div>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
};

export default StatsOverview;
