import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import categoriesRouter from "./categories";
import eventsRouter from "./events";
import registrationsRouter from "./registrations";
import usersRouter from "./users";
import contactRouter from "./contact";
import adminRouter from "./admin";
import organizerRouter from "./organizer";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(categoriesRouter);
router.use(eventsRouter);
router.use(registrationsRouter);
router.use(usersRouter);
router.use(contactRouter);
router.use(adminRouter);
router.use(organizerRouter);

export default router;
