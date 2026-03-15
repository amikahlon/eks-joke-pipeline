import os from "os";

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

export class SystemService {
  public getSystemInfo(): SystemInfoResponse {
    const totalMemoryBytes = os.totalmem();
    const freeMemoryBytes = os.freemem();
    const usedMemoryBytes = totalMemoryBytes - freeMemoryBytes;

    const cpus = os.cpus();
    const cpuModel = cpus.length > 0 ? cpus[0].model : "Unknown CPU";
    const cpuAverageSpeedMHz =
      cpus.length > 0
        ? cpus.reduce((sum, cpu) => sum + cpu.speed, 0) / cpus.length
        : 0;

    const rawNetworkInterfaces = os.networkInterfaces();
    const networkInterfaces = Object.keys(rawNetworkInterfaces);
    const networkInterfaceDetails = networkInterfaces.map((name) => {
      const addresses = rawNetworkInterfaces[name] ?? [];
      const addressCount = addresses.length;
      const internalAddressCount = addresses.filter(
        (address) => address.internal,
      ).length;

      return {
        name,
        addressCount,
        internalAddressCount,
      };
    });

    return {
      hostname: os.hostname(),
      osType: os.type(),
      osRelease: os.release(),
      platform: os.platform(),
      architecture: os.arch(),
      uptimeSeconds: os.uptime(),
      processUptimeSeconds: process.uptime(),
      totalMemoryBytes,
      freeMemoryBytes,
      usedMemoryBytes,
      memoryUsagePercent: (usedMemoryBytes / totalMemoryBytes) * 100,
      cpuModel,
      cpuCores: cpus.length,
      cpuAverageSpeedMHz,
      nodeVersion: process.version,
      processId: process.pid,
      serverTime: new Date().toISOString(),
      loadAverage: os.loadavg(),
      networkInterfaces,
      networkInterfaceDetails,
    };
  }
}
