import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useDeviceStore } from '../../src/stores/useDeviceStore';
import type { Device, Alert } from '../../src/types';

vi.mock('../../src/api/devices', () => ({
  fetchDevices: vi.fn(),
  fetchDeviceDetail: vi.fn(),
}));

vi.mock('../../src/api/alerts', () => ({
  fetchAlerts: vi.fn(),
  acknowledgeAlert: vi.fn(),
}));

import { fetchDevices, fetchDeviceDetail } from '../../src/api/devices';
import { fetchAlerts, acknowledgeAlert } from '../../src/api/alerts';

const mockDevices: Device[] = [
  {
    id: 'elevator_001',
    name: '电梯_001',
    type: 'elevator',
    typeName: '电梯',
    buildingId: 'B1',
    floor: 8,
    status: 'normal',
    lastUpdated: '2026-04-15T14:32:00Z',
  },
  {
    id: 'hvac_008',
    name: '空调_008',
    type: 'hvac',
    typeName: '空调',
    buildingId: 'B3',
    floor: 5,
    status: 'fault',
    lastUpdated: '2026-04-15T08:45:00Z',
  },
];

const mockDeviceWithAlerts: Device = {
  ...mockDevices[0],
  alerts: [
    {
      id: 'alt_001',
      deviceId: 'elevator_001',
      deviceName: '电梯_001',
      level: 'warning',
      message: '门故障告警',
      timestamp: '2026-04-15T14:30:00Z',
      acknowledged: false,
    },
  ],
};

describe('useDeviceStore', () => {
  beforeEach(() => {
    useDeviceStore.setState({
      devices: [],
      currentDevice: null,
      alerts: [],
      typeFilter: '',
      loading: false,
      detailLoading: false,
    });
    vi.clearAllMocks();
  });

  it('should fetch devices and update state', async () => {
    (fetchDevices as ReturnType<typeof vi.fn>).mockResolvedValue(mockDevices);

    await useDeviceStore.getState().fetchDevices('B1');

    const state = useDeviceStore.getState();
    expect(state.devices).toHaveLength(2);
    expect(state.devices[0].id).toBe('elevator_001');
    expect(state.loading).toBe(false);
  });

  it('should fetch device detail and set currentDevice', async () => {
    (fetchDeviceDetail as ReturnType<typeof vi.fn>).mockResolvedValue(mockDeviceWithAlerts);

    await useDeviceStore.getState().fetchDeviceDetail('elevator_001');

    const state = useDeviceStore.getState();
    expect(state.currentDevice).not.toBeNull();
    expect(state.currentDevice?.id).toBe('elevator_001');
    expect(state.currentDevice?.alerts).toHaveLength(1);
  });

  it('should clear current device', () => {
    useDeviceStore.setState({ currentDevice: mockDeviceWithAlerts });
    useDeviceStore.getState().clearCurrentDevice();
    expect(useDeviceStore.getState().currentDevice).toBeNull();
  });

  it('should set type filter', () => {
    useDeviceStore.getState().setTypeFilter('hvac');
    expect(useDeviceStore.getState().typeFilter).toBe('hvac');
  });

  it('should handle fetch errors gracefully', async () => {
    (fetchDevices as ReturnType<typeof vi.fn>).mockRejectedValue(new Error('Network error'));

    await useDeviceStore.getState().fetchDevices('B1');

    const state = useDeviceStore.getState();
    expect(state.devices).toHaveLength(0);
    expect(state.loading).toBe(false);
  });

  it('should acknowledge alert and update state immutably', async () => {
    const mockAlerts: Alert[] = [
      {
        id: 'alt_001',
        deviceId: 'elevator_001',
        deviceName: '电梯_001',
        level: 'warning',
        message: '门故障告警',
        timestamp: '2026-04-15T14:30:00Z',
        acknowledged: false,
      },
    ];
    useDeviceStore.setState({ alerts: mockAlerts });
    (acknowledgeAlert as ReturnType<typeof vi.fn>).mockResolvedValue({ id: 'alt_001', acknowledged: true });

    await useDeviceStore.getState().acknowledgeAlert('alt_001');

    const state = useDeviceStore.getState();
    expect(state.alerts[0].acknowledged).toBe(true);
  });
});
