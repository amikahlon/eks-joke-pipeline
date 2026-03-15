export interface SystemInfo {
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
  networkInterfaceDetails: {
    name: string;
    addressCount: number;
    internalAddressCount: number;
  }[];
}

export interface SystemApiResponse {
  success: boolean;
  data: SystemInfo;
  message?: string;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api";

export class SystemService {
  public static async getSystemInfo(): Promise<SystemInfo> {
    const response = await fetch(`${API_BASE_URL}/system/info`, {
      method: "GET",
      cache: "no-store",
    });

    const data: SystemApiResponse = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Failed to fetch system info");
    }

    return data.data;
  }
}
