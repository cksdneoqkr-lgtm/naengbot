import { Router, type IRouter } from "express";
import healthRouter from "./health";
import kakaoRouter from "./kakao";

const router: IRouter = Router();

router.use(healthRouter);
router.use(kakaoRouter);

export default router;
