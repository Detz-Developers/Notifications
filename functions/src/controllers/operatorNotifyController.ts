import { Request, Response } from "express";
import { db } from "../utils/db";
import { Notification } from "../models/operatorNotifyModel";

const NOTIF_REF = db.ref("notifications");

// Get all notifications
export const getNotifications = async (req: Request, res: Response) => {
  try {
    const snapshot = await NOTIF_REF.once("value");
    const data = snapshot.val() || {};
    res.status(200).json(Object.values(data));
  } catch (err) {
    res.status(500).json({ message: "Error fetching notifications", error: err });
  }
};

// Create new notification
export const createNotification = async (req: Request, res: Response) => {
  try {
    const { title, description, icon } = req.body;

    const newNotif: Notification = {
      id: Date.now().toString(),
      title,
      description,
      icon,
      timestamp: Date.now(),
    };

    await NOTIF_REF.child(newNotif.id).set(newNotif);

    res.status(201).json({ message: "Notification created", notification: newNotif });
  } catch (err) {
    res.status(500).json({ message: "Error creating notification", error: err });
  }
};
