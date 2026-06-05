const express = require("express");
const { Log } = require("../logging_middleware/index");
const notificationsRouter = require("./routes/notifications");

const app = express();
app.use(express.json());
app.use("/notifications", notificationsRouter);

app.listen(4000, () => {
  Log("backend", "info", "server", "Backend server started on port 4000");
});
