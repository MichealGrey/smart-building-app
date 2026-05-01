import { client } from './client';
import type { Building, Device } from '../types';

export async function fetchBuildings(): Promise<Building[]> {
  return client<Building[]>('/api/buildings');
}

export async function fetchDevices(params?: {
  buildingId?: string;
  status?: string;
  type?: string;
}): Promise<Device[]> {
  const searchParams = new URLSearchParams();
  if (params?.buildingId) searchParams.set('buildingId', params.buildingId);
  if (params?.status) searchParams.set('status', params.status);
  if (params?.type) searchParams.set('type', params.type);
  const query = searchParams.toString();
  return client<Device[]>(`/api/devices${query ? `?${query}` : ''}`);
}

export async function fetchDeviceDetail(id: string): Promise<Device> {
  return client<Device>(`/api/devices/${id}`);
}
