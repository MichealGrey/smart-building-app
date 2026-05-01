import { create } from 'zustand';
import type { Device, Alert, DeviceStatus } from '../types';
import { fetchDevices, fetchDeviceDetail } from '../api/devices';
import { fetchAlerts, acknowledgeAlert } from '../api/alerts';

interface DeviceState {
  devices: Device[];
  currentDevice: Device | null;
  alerts: Alert[];
  typeFilter: string;
  loading: boolean;
  detailLoading: boolean;
  fetchDevices: (buildingId: string, status?: DeviceStatus | '', type?: string) => Promise<void>;
  fetchDeviceDetail: (id: string) => Promise<void>;
  fetchAlerts: (buildingId: string) => Promise<void>;
  acknowledgeAlert: (alertId: string) => Promise<void>;
  setTypeFilter: (type: string) => void;
  clearCurrentDevice: () => void;
}

export const useDeviceStore = create<DeviceState>((set) => ({
  devices: [],
  currentDevice: null,
  alerts: [],
  typeFilter: '',
  loading: false,
  detailLoading: false,

  fetchDevices: async (buildingId, status, type) => {
    set({ loading: true });
    try {
      const devices = await fetchDevices({
        buildingId,
        status: status || undefined,
        type: type || undefined,
      });
      set({ devices, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchDeviceDetail: async (id) => {
    set({ detailLoading: true });
    try {
      const device = await fetchDeviceDetail(id);
      set({ currentDevice: device, detailLoading: false });
    } catch {
      set({ detailLoading: false });
    }
  },

  fetchAlerts: async (buildingId) => {
    try {
      const alerts = await fetchAlerts({ buildingId });
      set({ alerts });
    } catch {
      // silent
    }
  },

  acknowledgeAlert: async (alertId) => {
    try {
      await acknowledgeAlert(alertId);
      set((state) => ({
        alerts: state.alerts.map((a) =>
          a.id === alertId ? { ...a, acknowledged: true } : a,
        ),
        currentDevice: state.currentDevice
          ? {
              ...state.currentDevice,
              alerts: state.currentDevice.alerts?.map((a) =>
                a.id === alertId ? { ...a, acknowledged: true } : a,
              ),
            }
          : null,
      }));
    } catch {
      // silent
    }
  },

  setTypeFilter: (type) => {
    set({ typeFilter: type });
  },

  clearCurrentDevice: () => set({ currentDevice: null }),
}));
