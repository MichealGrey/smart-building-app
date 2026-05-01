import React from 'react';
import { Menu, Radio } from 'antd';
import { BuildOutlined } from '@ant-design/icons';
import { useBuildingStore } from '../../stores/useBuildingStore';
import { STATUS_FILTER_OPTIONS } from '../../utils/constants';
import type { DeviceStatus } from '../../types';

const Sidebar: React.FC = () => {
  const { buildings, selectedBuildingId, statusFilter, selectBuilding, setStatusFilter } =
    useBuildingStore();

  return (
    <div
      style={{
        width: 200,
        height: '100%',
        borderRight: '1px solid #f0f0f0',
        padding: '16px 0',
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
      }}
    >
      <div style={{ padding: '0 16px', marginBottom: 16 }}>
        <h4 style={{ margin: '0 0 12px 0', color: '#666', fontSize: 13 }}>楼栋选择</h4>
        <Menu
          mode="inline"
          selectedKeys={[selectedBuildingId]}
          onClick={({ key }) => selectBuilding(key)}
          items={buildings.map((b) => ({
            key: b.id,
            icon: <BuildOutlined />,
            label: `${b.name}（${b.deviceCount}台）`,
          }))}
          style={{ border: 'none' }}
        />
      </div>

      <div style={{ padding: '0 16px', borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
        <h4 style={{ margin: '0 0 12px 0', color: '#666', fontSize: 13 }}>状态筛选</h4>
        <Radio.Group
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as DeviceStatus | '')}
          optionType="button"
          buttonStyle="solid"
          style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}
        >
          {STATUS_FILTER_OPTIONS.map((opt) => (
            <Radio.Button key={opt.value} value={opt.value} style={{ marginBottom: 4 }}>
              {opt.label}
            </Radio.Button>
          ))}
        </Radio.Group>
      </div>
    </div>
  );
};

export default Sidebar;
