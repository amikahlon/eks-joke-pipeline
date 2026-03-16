export interface NetworkInterfaceInfo {
  name: string;
  addressCount: number;
  internalAddressCount: number;
}

export interface SystemInfoResponse {
  hostname: string;
  osType: string;
  osRelease: string;
  platform: string;
  architecture: string;
  uptimeSeconds: number;
  processUptimeSeconds: number;
  totalMemoryBytes: number;
  freeMemoryBytes: number;
  usedMemoryBytes: number;
  memoryUsagePercent: number;
  cpuModel: string;
  cpuCores: number;
  cpuAverageSpeedMHz: number;
  nodeVersion: string;
  processId: number;
  serverTime: string;
  loadAverage: number[];
  networkInterfaces: string[];
  networkInterfaceDetails: NetworkInterfaceInfo[];
}
