import { client } from './client';
import type { WorkOrder, CreateWorkOrderPayload, WorkOrderStatus } from '../types';

export async function fetchWorkOrders(params?: {
  status?: string;
}): Promise<WorkOrder[]> {
  const searchParams = new URLSearchParams();
  if (params?.status) searchParams.set('status', params.status);
  const query = searchParams.toString();
  return client<WorkOrder[]>(`/api/work-orders${query ? `?${query}` : ''}`);
}

export async function createWorkOrder(payload: CreateWorkOrderPayload): Promise<WorkOrder> {
  return client<WorkOrder>('/api/work-orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateWorkOrderStatus(
  id: string,
  status: WorkOrderStatus,
): Promise<WorkOrder> {
  return client<WorkOrder>(`/api/work-orders/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}
