import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import taskRoutes from "./routes/task.routes.js";

dotenv.config();

const app = express();

// ✅ CORS FIX
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/tasks", taskRoutes);

export default app;
