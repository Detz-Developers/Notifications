import { Router } from "express";
import { getNotifications, addNotification, deleteNotification } from "../controllers/inventoryNotifyController";

const router = Router();

router.get("/notifications", getNotifications);
router.post("/notifications", addNotification);
router.delete("/notifications/:id", deleteNotification);

export default router;
