import { students } from "../../data/students.js";
import { readAttendanceRecords } from "./storage.js";

export function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

export function getTodayAttendanceMap() {
  const today = getTodayDate();
  const todayRecord = readAttendanceRecords().find((record) => record.date === today);
  if (!todayRecord) {
    return Object.fromEntries(students.map((student) => [student.id, "Present"]));
  }
  return Object.fromEntries(todayRecord.entries.map((entry) => [entry.studentId, entry.status]));
}

export function computeStats() {
  const records = readAttendanceRecords();
  const totalStudents = students.length;
  const totalDays = records.length;
  const totals = { Present: 0, Absent: 0, Late: 0 };

  for (const record of records) {
    for (const entry of record.entries) {
      if (totals[entry.status] !== undefined) {
        totals[entry.status] += 1;
      }
    }
  }

  const allEntries = totalStudents * Math.max(totalDays, 1);
  const attendanceRate = ((totals.Present / allEntries) * 100).toFixed(1);

  return {
    totalStudents,
    totalDays,
    totals,
    attendanceRate
  };
}

export function getRecentActivity(limit = 6) {
  const records = readAttendanceRecords();
  const feed = [];

  for (const record of records) {
    for (const entry of record.entries) {
      const student = students.find((s) => s.id === entry.studentId);
      if (student) {
        feed.push({
          studentName: student.name,
          className: student.className,
          status: entry.status,
          date: record.date
        });
      }
    }
  }

  return feed.slice(0, limit);
}
