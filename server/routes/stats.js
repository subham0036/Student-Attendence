import { Router } from "express";
import Student from "../models/Student.js";
import AttendanceSheet from "../models/AttendanceSheet.js";

const router = Router();

router.get("/dashboard", async (_req, res, next) => {
  try {
    const [studentsCount, sheets] = await Promise.all([
      Student.countDocuments(),
      AttendanceSheet.find().sort({ date: -1 }).lean()
    ]);

    const totalDays = sheets.length;
    const totals = { Present: 0, Absent: 0, Late: 0 };

    for (const sheet of sheets) {
      for (const entry of sheet.entries) {
        if (totals[entry.status] !== undefined) {
          totals[entry.status] += 1;
        }
      }
    }

    const allEntries = Math.max(totalDays, 1) * Math.max(studentsCount, 1);
    const attendanceRate = (((totals.Present || 0) / allEntries) * 100).toFixed(1);

    const students = await Student.find().lean();
    const byId = Object.fromEntries(students.map((s) => [String(s._id), s]));

    const feed = [];
    for (const sheet of [...sheets].sort((a, b) => b.date.localeCompare(a.date))) {
      for (const entry of sheet.entries) {
        const sid = String(entry.student);
        const st = byId[sid];
        if (st) {
          feed.push({
            studentName: st.name,
            className: st.className,
            status: entry.status,
            date: sheet.date
          });
        }
      }
    }

    const recentActivity = feed.slice(0, 6);

    res.json({
      totalStudents: studentsCount,
      totalDays,
      totals,
      attendanceRate,
      recentActivity
    });
  } catch (err) {
    next(err);
  }
});

router.get("/reports", async (_req, res, next) => {
  try {
    const sheets = await AttendanceSheet.find().lean();
    const totals = { Present: 0, Absent: 0, Late: 0 };
    for (const sheet of sheets) {
      for (const entry of sheet.entries) {
        if (totals[entry.status] !== undefined) {
          totals[entry.status] += 1;
        }
      }
    }
    const totalMarked = totals.Present + totals.Late + totals.Absent;

    const studentsCount = await Student.countDocuments();
    const totalDays = sheets.length;
    const allEntries = Math.max(totalDays, 1) * Math.max(studentsCount, 1);
    const attendanceRate = (((totals.Present || 0) / allEntries) * 100).toFixed(1);

    res.json({
      totals,
      totalMarked,
      attendanceRate,
      metrics: [
        { label: "Present", value: totals.Present },
        { label: "Late", value: totals.Late },
        { label: "Absent", value: totals.Absent },
        { label: "Overall Rate", value: `${attendanceRate}%` }
      ],
      bars: [
        {
          label: "Present",
          value: totals.Present,
          pct: totalMarked === 0 ? 0 : ((totals.Present / totalMarked) * 100).toFixed(1)
        },
        {
          label: "Late",
          value: totals.Late,
          pct: totalMarked === 0 ? 0 : ((totals.Late / totalMarked) * 100).toFixed(1)
        },
        {
          label: "Absent",
          value: totals.Absent,
          pct: totalMarked === 0 ? 0 : ((totals.Absent / totalMarked) * 100).toFixed(1)
        }
      ]
    });
  } catch (err) {
    next(err);
  }
});

export default router;
