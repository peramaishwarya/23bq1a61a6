const express = require("express");
const { Log } = require("../../logging_middleware/index");
const db = require("../utils/db");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { limit, page, notification_type } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const query = `
      SELECT * FROM notifications
      WHERE notificationType = ?
      ORDER BY createdAt DESC
      LIMIT ? OFFSET ?;
    `;
    const results = await db.execute(query, [notification_type, limit, offset]);
    Log("backend", "info", "controller", "Fetched notifications successfully");
    res.status(200).json({ notifications: results });
  } catch (error) {
    Log("backend", "error", "controller", "Failed to fetch notifications");
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
