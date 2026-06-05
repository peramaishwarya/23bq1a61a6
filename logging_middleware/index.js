const axios = require("axios");
async function Log(stack, level, pkg, message) {
  try {
    await axios.post("http://4.224.186.213/evaluation-service/logs", {
      stack,
      level,
      package: pkg,
      message,
    });
    console.log(`[${level.toUpperCase()}] ${pkg}: ${message}`);
  } catch (err) {
    console.error("Logging failed:", err);
  }
}
module.exports = { Log };
