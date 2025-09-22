import { Request, Response } from "express";
import { db } from "../utils/db";
import { Notification } from "../models/inventoryNotifyModel";

// ✅ Get all notifications
export const getNotifications = async (req: Request, res: Response) => {
  try {
    const snapshot = await db.ref("inventory/notifications").once("value");
    res.status(200).json(snapshot.val() || {});
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

// ✅ Add new notification
export const addNotification = async (req: Request, res: Response) => {
  try {
    const { title, message } = req.body;

    if (!title || !message) {
      return res.status(400).json({ error: "Title and message are required" });
    }

    const newRef = db.ref("inventory/notifications").push();
    const notification: Notification = {
      id: newRef.key!,
      title,
      message,
      timestamp: Date.now(),
    };

    await newRef.set(notification);
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ error: "Failed to save notification" });
  }
};

// ✅ Delete a notification
export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ error: "ID is required" });

    await db.ref(`inventory/notifications/${id}`).remove();
    res.status(200).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete notification" });
  }
};
