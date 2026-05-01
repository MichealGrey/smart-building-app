import { client } from './client';
import type { Alert } from '../types';

export async function fetchAlerts(params?: {
  buildingId?: string;
  level?: string;
  acknowledged?: boolean;
}): Promise<Alert[]> {
  const searchParams = new URLSearchParams();
  if (params?.buildingId) searchParams.set('buildingId', params.buildingId);
  if (params?.level) searchParams.set('level', params.level);
  if (params?.acknowledged !== undefined)
    searchParams.set('acknowledged', String(params.acknowledged));
  const query = searchParams.toString();
  return client<Alert[]>(`/api/alerts${query ? `?${query}` : ''}`);
}

export async function acknowledgeAlert(id: string): Promise<{ id: string; acknowledged: boolean }> {
  return client<{ id: string; acknowledged: boolean }>(`/api/alerts/${id}/ack`, {
    method: 'POST',
  });
}
