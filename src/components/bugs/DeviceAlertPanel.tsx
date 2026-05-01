import React, { useState, useEffect, useCallback } from 'react';
import { Tag, Checkbox, Select, Spin } from 'antd';
import type { Alert, AlertLevel } from '../../types';
import { ALERT_LEVEL_MAP } from '../../utils/constants';
import { fetchAlerts, acknowledgeAlert } from '../../api/alerts';

interface DeviceAlertPanelProps {
  buildingId: string;
  onAlertClick?: (alert: Alert) => void;
}

const LEVEL_COLORS: Record<AlertLevel, string> = {
  critical: '#ff4d4f',
  warning: '#faad14',
  info: '#1890ff',
};

const DeviceAlertPanel: React.FC<DeviceAlertPanelProps> = ({
  buildingId,
  onAlertClick,
}) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchAlertsData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAlerts({ buildingId });
      setAlerts(data);
    } catch (err) {
      console.error('Failed to fetch alerts:', err);
    } finally {
      setLoading(false);
    }
  }, [buildingId]);

  useEffect(() => {
    fetchAlertsData();
  }, [fetchAlertsData]);

  useEffect(() => {
    if (autoRefresh) {
      const timer = setInterval(fetchAlertsData, 5000);
      return () => clearInterval(timer);
    }
  }, [autoRefresh, fetchAlertsData]);

  const handleAcknowledge = async (alertId: string) => {
    try {
      await acknowledgeAlert(alertId);
      setAlerts((prev) =>
        prev.map((a) =>
          a.id === alertId ? { ...a, acknowledged: true } : a,
        ),
      );
    } catch (err) {
      console.error('Failed to acknowledge alert:', err);
    }
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'all') return true;
    if (filter === 'unacknowledged') return !a.acknowledged;
    return a.level === filter;
  });

  return (
    <div style={{ border: '1px solid #e8e8e8', borderRadius: 8, padding: 16, marginTop: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h3 style={{ margin: 0 }}>
          设备告警
          <span style={{ fontSize: 14, color: '#999', marginLeft: 8 }}>
            ({filteredAlerts.length})
          </span>
        </h3>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Select
            value={filter}
            onChange={setFilter}
            size="small"
            style={{ width: 100 }}
            options={[
              { label: '全部', value: 'all' },
              { label: '严重', value: 'critical' },
              { label: '警告', value: 'warning' },
              { label: '信息', value: 'info' },
              { label: '未确认', value: 'unacknowledged' },
            ]}
          />
          <Checkbox
            checked={autoRefresh}
            onChange={(e) => setAutoRefresh(e.target.checked)}
          >
            自动刷新
          </Checkbox>
        </div>
      </div>

      {loading && <div style={{ textAlign: 'center', padding: 20 }}><Spin /></div>}

      {!loading && filteredAlerts.map((alert) => {
        const levelConfig = ALERT_LEVEL_MAP[alert.level];
        return (
          <div
            key={alert.id}
            onClick={() => onAlertClick?.(alert)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 12px',
              marginBottom: 4,
              borderRadius: 4,
              cursor: 'pointer',
              backgroundColor: alert.acknowledged ? '#fafafa' : '#fff',
              borderLeft: `3px solid ${LEVEL_COLORS[alert.level]}`,
              opacity: alert.acknowledged ? 0.6 : 1,
            }}
          >
            <Tag color={levelConfig.color} style={{ margin: 0 }}>
              {levelConfig.label}
            </Tag>
            <span style={{ fontWeight: 500, minWidth: 80 }}>{alert.deviceName}</span>
            <span style={{ flex: 1, color: '#666' }}>{alert.message}</span>
            <span style={{ fontSize: 12, color: '#999', minWidth: 70 }}>
              {new Date(alert.timestamp).toLocaleTimeString('zh-CN')}
            </span>
            {!alert.acknowledged && (
              <a
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcknowledge(alert.id);
                }}
                style={{ fontSize: 12 }}
              >
                确认
              </a>
            )}
          </div>
        );
      })}

      {!loading && filteredAlerts.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>暂无告警</div>
      )}
    </div>
  );
};

export default DeviceAlertPanel;
