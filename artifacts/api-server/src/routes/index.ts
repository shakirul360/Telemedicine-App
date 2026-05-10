import { Router, type IRouter } from "express";
import healthRouter from "./health";
import telemedicineRouter from "./telemedicine";

const router: IRouter = Router();

router.use(healthRouter);
router.use(telemedicineRouter);

export default router;
