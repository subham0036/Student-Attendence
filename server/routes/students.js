import { Router } from "express";
import Student from "../models/Student.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const students = await Student.find().sort({ rollNo: 1 }).lean();
    res.json(students);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { rollNo, name, className, guardian, phone } = req.body ?? {};
    if (!rollNo || !name || !className || !guardian || !phone) {
      return res.status(400).json({ message: "rollNo, name, className, guardian, phone are required" });
    }
    const created = await Student.create({ rollNo, name, className, guardian, phone });
    res.status(201).json(created);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Duplicate roll number" });
    }
    next(err);
  }
});

export default router;
