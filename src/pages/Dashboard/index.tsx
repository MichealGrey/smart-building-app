import React, { useEffect } from 'react';
import { useBuildingStore } from '../../stores/useBuildingStore';
import { useDeviceStore } from '../../stores/useDeviceStore';
import StatsOverview from './StatsOverview';
import DeviceTable from './DeviceTable';
import DeviceDetailDrawer from './DeviceDetailDrawer';
import DeviceAlertPanel from '../../components/bugs/DeviceAlertPanel';

const Dashboard: React.FC = () => {
  const { selectedBuildingId, statusFilter, fetchBuildings } = useBuildingStore();
  const { devices, currentDevice, typeFilter, loading, detailLoading, fetchDevices, fetchDeviceDetail, setTypeFilter, clearCurrentDevice } = useDeviceStore();

  useEffect(() => {
    fetchBuildings();
  }, [fetchBuildings]);

  useEffect(() => {
    if (selectedBuildingId) {
      fetchDevices(selectedBuildingId, statusFilter, typeFilter);
    }
  }, [selectedBuildingId, statusFilter, typeFilter, fetchDevices]);

  const handleRowClick = (device: typeof devices[0]) => {
    fetchDeviceDetail(device.id);
  };

  return (
    <div style={{ padding: 24 }}>
      <StatsOverview devices={devices} />
      <DeviceTable
        devices={devices}
        loading={loading}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        onRowClick={handleRowClick}
      />
      {selectedBuildingId && (
        <DeviceAlertPanel buildingId={selectedBuildingId} />
      )}
      <DeviceDetailDrawer
        device={currentDevice}
        loading={detailLoading}
        onClose={clearCurrentDevice}
      />
    </div>
  );
};

export default Dashboard;
