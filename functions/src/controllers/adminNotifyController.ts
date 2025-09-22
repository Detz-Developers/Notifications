import { Request, Response } from "express";
import { db } from "../utils/db";
import { AdminNotification } from "../models/adminNotifyModel";

// Get all notifications
export const getNotifications = async (req: Request, res: Response) => {
  try {
    const snapshot = await db.ref("admin/notifications").once("value");
    res.status(200).json(snapshot.val() || {});
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};

// Add new notification
export const addNotification = async (req: Request, res: Response) => {
  try {
    const { type, title, message, priority } = req.body;
    if (!type || !title || !message || !priority) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newRef = db.ref("admin/notifications").push();
    const notification: AdminNotification = {
      id: newRef.key!,
      type,
      title,
      message,
      priority,
      timestamp: Date.now(),
      isRead: false
    };

    await newRef.set(notification);
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ error: "Failed to add notification" });
  }
};

// Delete a notification
export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: "ID is required" });

    await db.ref(`admin/notifications/${id}`).remove();
    res.status(200).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete notification" });
  }
};
