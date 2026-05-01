import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import DeviceAlertPanel from '../../src/components/bugs/DeviceAlertPanel';

vi.mock('../../src/api/alerts', () => ({
  fetchAlerts: vi.fn(),
  acknowledgeAlert: vi.fn(),
}));

import { fetchAlerts, acknowledgeAlert } from '../../src/api/alerts';

const mockAlerts = [
  {
    id: 'alt_001',
    deviceId: 'elevator_002',
    deviceName: '电梯_002',
    buildingId: 'B1',
    level: 'warning' as const,
    message: '门故障告警',
    timestamp: '2026-04-15T14:30:00Z',
    acknowledged: false,
  },
  {
    id: 'alt_002',
    deviceId: 'hvac_008',
    deviceName: '空调_008',
    buildingId: 'B3',
    level: 'critical' as const,
    message: '压缩机故障',
    timestamp: '2026-04-15T08:45:00Z',
    acknowledged: true,
  },
];

describe('DeviceAlertPanel', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (fetchAlerts as ReturnType<typeof vi.fn>).mockResolvedValue(mockAlerts);
  });

  it('should render alerts after fetching', async () => {
    render(<DeviceAlertPanel buildingId="B1" />);

    await waitFor(() => {
      expect(screen.getByText('门故障告警')).toBeInTheDocument();
    });
  });

  it('should show alert count', async () => {
    render(<DeviceAlertPanel buildingId="B1" />);

    await waitFor(() => {
      expect(screen.getByText(/\(2\)/)).toBeInTheDocument();
    });
  });

  it('should acknowledge alert on click', async () => {
    (acknowledgeAlert as ReturnType<typeof vi.fn>).mockResolvedValue({
      id: 'alt_001',
      acknowledged: true,
    });

    render(<DeviceAlertPanel buildingId="B1" />);

    await waitFor(() => {
      expect(screen.getByText('确认')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('确认'));

    await waitFor(() => {
      expect(acknowledgeAlert).toHaveBeenCalledWith('alt_001');
    });
  });

  it('should show empty state when no alerts', async () => {
    (fetchAlerts as ReturnType<typeof vi.fn>).mockResolvedValue([]);

    render(<DeviceAlertPanel buildingId="B1" />);

    await waitFor(() => {
      expect(screen.getByText('暂无告警')).toBeInTheDocument();
    });
  });
});
