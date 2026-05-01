import React from 'react';
import { Descriptions, Button, Tag, Drawer, message } from 'antd';
import type { WorkOrder, WorkOrderStatus } from '../../types';
import { WORK_ORDER_STATUS_MAP, PRIORITY_MAP, VALID_TRANSITIONS } from '../../utils/constants';

interface WorkOrderDetailProps {
  workOrder: WorkOrder | null;
  onClose: () => void;
  onAdvanceStatus: (id: string, nextStatus: WorkOrderStatus) => Promise<boolean>;
}

const WorkOrderDetail: React.FC<WorkOrderDetailProps> = ({
  workOrder,
  onClose,
  onAdvanceStatus,
}) => {
  if (!workOrder) return null;

  const nextStatuses = VALID_TRANSITIONS[workOrder.status] || [];

  const handleAdvance = async (nextStatus: WorkOrderStatus) => {
    const success = await onAdvanceStatus(workOrder.id, nextStatus);
    if (success) {
      message.success('状态更新成功');
    }
  };

  const statusConfig = WORK_ORDER_STATUS_MAP[workOrder.status];
  const priorityConfig = PRIORITY_MAP[workOrder.priority];

  return (
    <Drawer
      title={`${workOrder.id} · ${workOrder.title}`}
      open={!!workOrder}
      onClose={onClose}
      width={480}
    >
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="状态">
          <Tag color={statusConfig.color}>{statusConfig.label}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="优先级">
          <Tag color={priorityConfig.color}>{priorityConfig.label}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="关联设备">{workOrder.deviceName}</Descriptions.Item>
        <Descriptions.Item label="创建时间">
          {new Date(workOrder.createdAt).toLocaleString('zh-CN')}
        </Descriptions.Item>
        <Descriptions.Item label="更新时间">
          {new Date(workOrder.updatedAt).toLocaleString('zh-CN')}
        </Descriptions.Item>
        <Descriptions.Item label="描述">{workOrder.description}</Descriptions.Item>
      </Descriptions>

      {nextStatuses.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <h4>状态流转</h4>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {nextStatuses.map((ns) => {
              const nsConfig = WORK_ORDER_STATUS_MAP[ns];
              return (
                <Button
                  key={ns}
                  type="primary"
                  onClick={() => handleAdvance(ns)}
                >
                  推进到{nsConfig.label}
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {nextStatuses.length === 0 && (
        <div style={{ marginTop: 24, color: '#52c41a', fontWeight: 600 }}>
          工单已完成
        </div>
      )}
    </Drawer>
  );
};

export default WorkOrderDetail;
