const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// IMPORTANT for Roblox HttpService
app.use(cors());
app.use(express.json());

// Health check (Roblox can ping this)
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Roblox API is running"
  });
});

// Main Roblox endpoint
app.post("/api/message", (req, res) => {
  try {
    const body = req.body;

    // Roblox sends JSON like:
    // { "message": "hello" }
    const message = body?.message;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Missing 'message' field"
      });
    }

    // Simple response (no memory, no storage)
    return res.json({
      success: true,
      input: message,
      reply: `Server received: ${message}`
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "Server error"
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Roblox API running on port ${PORT}`);
});
