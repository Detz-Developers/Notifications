import { Router } from "express";
import { getNotifications, createNotification } from "../controllers/operatorNotifyController";

const router = Router();

router.get("/", getNotifications);
router.post("/", createNotification);

export default router;
