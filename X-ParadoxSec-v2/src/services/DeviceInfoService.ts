import * as ExpoDevice from 'expo-device';
import * as Network from 'expo-network';
import * as FileSystem from 'expo-file-system';
import { Platform } from 'react-native';

export interface RealDeviceInfo {
  deviceName: string;
  brand: string;
  model: string;
  manufacturer: string;
  systemName: string;
  systemVersion: string;
  apiLevel: number;
  isEmulator: boolean;
  totalMemory: number;
  freeStorage: number;
  totalStorage: number;
  ipAddress: string;
  batteryLevel: number;
  appVersion: string;
  uniqueId: string;
  bundleId: string;
}

export async function getRealDeviceInfo(): Promise<RealDeviceInfo> {
  const [ipAddress, freeStorage] = await Promise.all([
    Network.getIpAddressAsync().catch(() => 'Unknown'),
    FileSystem.getFreeDiskStorageAsync().catch(() => 0),
  ]);

  return {
    deviceName: ExpoDevice.deviceName ?? 'Unknown',
    brand: ExpoDevice.brand ?? 'Unknown',
    model: ExpoDevice.modelName ?? 'Unknown',
    manufacturer: ExpoDevice.manufacturer ?? 'Unknown',
    systemName: Platform.OS === 'android' ? 'Android' : 'iOS',
    systemVersion: ExpoDevice.osVersion ?? 'Unknown',
    apiLevel: ExpoDevice.platformApiLevel ?? 0,
    isEmulator: !ExpoDevice.isDevice,
    totalMemory: ExpoDevice.totalMemory ?? 0,
    freeStorage,
    totalStorage: 0,
    ipAddress,
    batteryLevel: 0,
    appVersion: '1.0.0',
    uniqueId: 'N/A',
    bundleId: 'com.xora.xparadoxsec',
  };
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}
