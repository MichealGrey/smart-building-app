import React, { useEffect, useState } from 'react';
import { Button, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useWorkOrderStore } from '../../stores/useWorkOrderStore';
import WorkOrderTable from './WorkOrderTable';
import CreateWorkOrderModal from './CreateWorkOrderModal';
import WorkOrderDetail from './WorkOrderDetail';
import type { WorkOrder, WorkOrderStatus, Priority } from '../../types';

const WorkOrders: React.FC = () => {
  const {
    workOrders,
    statusFilter,
    loading,
    error,
    fetchWorkOrders,
    createWorkOrder,
    advanceStatus,
    setStatusFilter,
    clearError,
  } = useWorkOrderStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<WorkOrder | null>(null);

  useEffect(() => {
    fetchWorkOrders(statusFilter);
  }, [statusFilter, fetchWorkOrders]);

  useEffect(() => {
    if (error) {
      message.error(error);
      clearError();
    }
  }, [error, clearError]);

  const handleCreate = async (values: { title: string; description: string; deviceId: string; priority: Priority }) => {
    const result = await createWorkOrder(values);
    if (result) {
      message.success('工单创建成功');
      setModalOpen(false);
      fetchWorkOrders(statusFilter);
    } else {
      message.error('工单创建失败');
    }
  };

  const handleAdvance = async (id: string, nextStatus: WorkOrderStatus) => {
    const success = await advanceStatus(id, nextStatus);
    if (success) {
      const updated = useWorkOrderStore.getState().workOrders.find((wo) => wo.id === id);
      if (updated) setSelectedWorkOrder(updated);
    }
    return success;
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>工单管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
          创建工单
        </Button>
      </div>

      <WorkOrderTable
        workOrders={workOrders}
        loading={loading}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onRowClick={setSelectedWorkOrder}
      />

      <CreateWorkOrderModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        loading={loading}
      />

      <WorkOrderDetail
        workOrder={selectedWorkOrder}
        onClose={() => setSelectedWorkOrder(null)}
        onAdvanceStatus={handleAdvance}
      />
    </div>
  );
};

export default WorkOrders;
