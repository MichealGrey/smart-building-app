import { create } from 'zustand';
import type { WorkOrder, WorkOrderStatus, CreateWorkOrderPayload } from '../types';
import { fetchWorkOrders, createWorkOrder, updateWorkOrderStatus } from '../api/workOrders';
import { ApiError } from '../api/client';

interface WorkOrderState {
  workOrders: WorkOrder[];
  statusFilter: WorkOrderStatus | '';
  loading: boolean;
  error: string | null;
  fetchWorkOrders: (status?: WorkOrderStatus | '') => Promise<void>;
  createWorkOrder: (payload: CreateWorkOrderPayload) => Promise<WorkOrder | null>;
  advanceStatus: (id: string, nextStatus: WorkOrderStatus) => Promise<boolean>;
  setStatusFilter: (status: WorkOrderStatus | '') => void;
  clearError: () => void;
}

export const useWorkOrderStore = create<WorkOrderState>((set) => ({
  workOrders: [],
  statusFilter: '',
  loading: false,
  error: null,

  fetchWorkOrders: async (status) => {
    set({ loading: true });
    try {
      const workOrders = await fetchWorkOrders({
        status: status || undefined,
      });
      set({ workOrders, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  createWorkOrder: async (payload) => {
    try {
      const wo = await createWorkOrder(payload);
      set((state) => ({
        workOrders: [wo, ...state.workOrders],
      }));
      return wo;
    } catch {
      return null;
    }
  },

  advanceStatus: async (id, nextStatus) => {
    try {
      const updated = await updateWorkOrderStatus(id, nextStatus);
      set((state) => ({
        workOrders: state.workOrders.map((wo) =>
          wo.id === id ? updated : wo,
        ),
      }));
      return true;
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        set({ error: err.message });
      } else {
        set({ error: '状态更新失败' });
      }
      return false;
    }
  },

  setStatusFilter: (status) => set({ statusFilter: status }),
  clearError: () => set({ error: null }),
}));
