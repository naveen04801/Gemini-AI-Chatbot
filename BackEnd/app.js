import express from "express";
import "dotenv/config";
import cors from "cors";

import chatRoutes from "./routes/chatRoutes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Home route
app.get("/", (req, res) => {
  res.send("Hello Running");
});

// Chat routes
app.use("/api/chat", chatRoutes);

// Export app for Vercel
export default app;