import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import studentsRouter from "./routes/students.js";
import attendanceRouter from "./routes/attendance.js";
import statsRouter from "./routes/stats.js";

const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentAttendance";

await mongoose.connect(MONGO_URI);

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN?.split(",").map((s) => s.trim()) || true,
    credentials: false
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, mongo: mongoose.connection.readyState === 1 });
});

app.use("/api/students", studentsRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/stats", statsRouter);

app.use((_req, res) => res.status(404).json({ message: "Not found" }));

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: err.message ?? "Internal error" });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
