import { Router } from "express";
import mongoose from "mongoose";
import Student from "../models/Student.js";
import AttendanceSheet from "../models/AttendanceSheet.js";

const router = Router();

function isValidDateKey(d) {
  return /^\d{4}-\d{2}-\d{2}$/.test(d);
}

router.get("/date/:date", async (req, res, next) => {
  try {
    const { date } = req.params;
    if (!isValidDateKey(date)) {
      return res.status(400).json({ message: "date must be YYYY-MM-DD" });
    }

    let sheet = await AttendanceSheet.findOne({ date })
      .populate("entries.student", "rollNo name className guardian phone")
      .lean();

    const students = await Student.find().sort({ rollNo: 1 }).lean();

    if (!sheet) {
      const defaultEntries = students.map((s) => ({
        studentId: s._id.toString(),
        status: "Present",
        rollNo: s.rollNo,
        name: s.name,
        className: s.className
      }));
      return res.json({
        date,
        sheet: null,
        defaultEntries
      });
    }

    const byStudent = Object.fromEntries(
      sheet.entries.map((e) => [String(e.student._id), { status: e.status, student: e.student }])
    );

    const entries = students.map((s) => ({
      studentId: s._id.toString(),
      status: byStudent[s._id.toString()]?.status ?? "Present",
      rollNo: s.rollNo,
      name: s.name,
      className: s.className
    }));

    res.json({
      date,
      sheet,
      entries
    });
  } catch (err) {
    next(err);
  }
});

router.put("/date/:date", async (req, res, next) => {
  try {
    const { date } = req.params;
    if (!isValidDateKey(date)) {
      return res.status(400).json({ message: "date must be YYYY-MM-DD" });
    }

    const { entries } = req.body ?? {};
    if (!Array.isArray(entries) || entries.length === 0) {
      return res.status(400).json({ message: "entries array required" });
    }

    const normalized = [];
    for (const row of entries) {
      const { studentId, status } = row ?? {};
      if (!studentId || !["Present", "Late", "Absent"].includes(status)) {
        return res.status(400).json({
          message: "Each entry needs studentId and status (Present | Late | Absent)"
        });
      }
      if (!mongoose.isValidObjectId(studentId)) {
        return res.status(400).json({ message: `Invalid studentId: ${studentId}` });
      }
      normalized.push({ student: studentId, status });
    }

    const sheet = await AttendanceSheet.findOneAndUpdate(
      { date },
      { $set: { date, entries: normalized } },
      { new: true, upsert: true, runValidators: true }
    )
      .populate("entries.student", "rollNo name className")
      .lean();

    res.json(sheet);
  } catch (err) {
    next(err);
  }
});

router.get("/", async (_req, res, next) => {
  try {
    const sheets = await AttendanceSheet.find().sort({ date: -1 }).lean();
    res.json(sheets);
  } catch (err) {
    next(err);
  }
});

export default router;
