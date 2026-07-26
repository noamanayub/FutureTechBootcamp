import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import usersRouter from "./users";
import reportsRouter from "./reports";
import categoriesRouter from "./categories";
import schedulesRouter from "./schedules";
import recyclingCentersRouter from "./recycling-centers";
import notificationsRouter from "./notifications";
import contactRouter from "./contact";
import analyticsRouter from "./analytics";
import communityRouter from "./community";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(usersRouter);
router.use(reportsRouter);
router.use(categoriesRouter);
router.use(schedulesRouter);
router.use(recyclingCentersRouter);
router.use(notificationsRouter);
router.use(contactRouter);
router.use(analyticsRouter);
router.use(communityRouter);

export default router;
