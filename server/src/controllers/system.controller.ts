import { Request, Response } from "express";
import { SystemService } from "../services/system.service";

const systemService = new SystemService();

export class SystemController {
  public getSystemInfo(_req: Request, res: Response): void {
    try {
      const systemInfo = systemService.getSystemInfo();

      res.status(200).json({
        success: true,
        data: systemInfo,
      });
    } catch (error) {
      console.error("Error fetching system info:", error);

      res.status(500).json({
        success: false,
        message: "Failed to fetch system info",
      });
    }
  }
}
