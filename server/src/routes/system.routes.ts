import { Router } from "express";
import { SystemController } from "../controllers/system.controller";

const router = Router();
const systemController = new SystemController();

router.get("/info", (req, res) => systemController.getSystemInfo(req, res));

export default router;
