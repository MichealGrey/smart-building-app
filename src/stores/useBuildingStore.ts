import { create } from 'zustand';
import type { Building, DeviceStatus } from '../types';
import { fetchBuildings } from '../api/devices';

interface BuildingState {
  buildings: Building[];
  selectedBuildingId: string;
  statusFilter: DeviceStatus | '';
  loading: boolean;
  fetchBuildings: () => Promise<void>;
  selectBuilding: (id: string) => void;
  setStatusFilter: (status: DeviceStatus | '') => void;
}

export const useBuildingStore = create<BuildingState>((set) => ({
  buildings: [],
  selectedBuildingId: '',
  statusFilter: '',
  loading: false,

  fetchBuildings: async () => {
    set({ loading: true });
    try {
      const buildings = await fetchBuildings();
      set({ buildings, loading: false });
      if (buildings.length > 0) {
        set((state) => {
          if (!state.selectedBuildingId) {
            return { selectedBuildingId: buildings[0].id };
          }
          return {};
        });
      }
    } catch {
      set({ loading: false });
    }
  },

  selectBuilding: (id) => set({ selectedBuildingId: id }),
  setStatusFilter: (status) => set({ statusFilter: status }),
}));
