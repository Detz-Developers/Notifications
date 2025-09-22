import * as admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp(); // dbURL ganna one nane, auto set wenawa
}

export const db = admin.database();
