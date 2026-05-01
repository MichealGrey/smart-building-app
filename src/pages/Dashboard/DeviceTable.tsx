import React from 'react';
import { Table, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Device, DeviceStatus } from '../../types';
import { DEVICE_TYPE_OPTIONS } from '../../utils/constants';
import StatusTag from '../../components/StatusTag';

interface DeviceTableProps {
  devices: Device[];
  loading: boolean;
  typeFilter: string;
  onTypeFilterChange: (type: string) => void;
  onRowClick: (device: Device) => void;
}

const DeviceTable: React.FC<DeviceTableProps> = ({
  devices,
  loading,
  typeFilter,
  onTypeFilterChange,
  onRowClick,
}) => {
  const columns: ColumnsType<Device> = [
    {
      title: '设备名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '楼层',
      key: 'floor',
      render: (_, record) => {
        const floorLabel = record.floor < 0 ? `B${Math.abs(record.floor)}` : `${record.floor}F`;
        return `${record.buildingId}-${floorLabel}`;
      },
    },
    {
      title: '类型',
      dataIndex: 'typeName',
      key: 'typeName',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: DeviceStatus) => <StatusTag status={status} />,
    },
    {
      title: '最后更新',
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
      render: (val: string) => new Date(val).toLocaleString('zh-CN'),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ margin: 0 }}>设备列表</h3>
        <Select
          value={typeFilter}
          onChange={onTypeFilterChange}
          style={{ width: 140 }}
          options={DEVICE_TYPE_OPTIONS}
        />
      </div>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={devices}
        loading={loading}
        pagination={{ pageSize: 20, showSizeChanger: false }}
        onRow={(record) => ({
          onClick: () => onRowClick(record),
          style: { cursor: 'pointer' },
        })}
        size="middle"
      />
    </div>
  );
};

export default DeviceTable;
