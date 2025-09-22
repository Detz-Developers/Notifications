import * as functions from "firebase-functions/v2/https";
import express from "express"; 

import operatorNotifyRoutes from "./routes/operatorNotifyRoutes";
import inventoryNotifyRoutes from "./routes/inventoryNotifyRoutes";
import adminNotifyRoutes from "./routes/adminNotifyRoutes";

const app = express();
app.use(express.json());

// Operator Notifications
app.use("/operator/notifications", operatorNotifyRoutes);

// Inventory Notifications
app.use("/inventory/notifications", inventoryNotifyRoutes);

// Admin Notifications
app.use("/admin/notifications", adminNotifyRoutes);

// Export as Firebase Function
export const api = functions.onRequest(app);
