import React from 'react';
import { Table, Select, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { WorkOrder, WorkOrderStatus } from '../../types';
import { WORK_ORDER_STATUS_MAP, PRIORITY_MAP, WORK_ORDER_STATUS_OPTIONS } from '../../utils/constants';

interface WorkOrderTableProps {
  workOrders: WorkOrder[];
  loading: boolean;
  statusFilter: WorkOrderStatus | '';
  onStatusFilterChange: (status: WorkOrderStatus | '') => void;
  onRowClick: (workOrder: WorkOrder) => void;
}

const WorkOrderTable: React.FC<WorkOrderTableProps> = ({
  workOrders,
  loading,
  statusFilter,
  onStatusFilterChange,
  onRowClick,
}) => {
  const columns: ColumnsType<WorkOrder> = [
    {
      title: '编号',
      dataIndex: 'id',
      key: 'id',
      width: 100,
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: WorkOrderStatus) => {
        const config = WORK_ORDER_STATUS_MAP[status];
        return <Tag color={config.color}>{config.label}</Tag>;
      },
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: 'high' | 'medium' | 'low') => {
        const config = PRIORITY_MAP[priority];
        return <Tag color={config.color}>{config.label}</Tag>;
      },
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (val: string) => new Date(val).toLocaleString('zh-CN'),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ margin: 0 }}>工单列表</h3>
        <Select
          value={statusFilter}
          onChange={onStatusFilterChange}
          style={{ width: 140 }}
          options={WORK_ORDER_STATUS_OPTIONS}
        />
      </div>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={workOrders}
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

export default WorkOrderTable;
