const KEY = "student_attendance_records";

export function readAttendanceRecords() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function upsertAttendanceRecord(record) {
  const records = readAttendanceRecords();
  const index = records.findIndex((item) => item.date === record.date);
  if (index >= 0) {
    records[index] = record;
  } else {
    records.unshift(record);
  }
  localStorage.setItem(KEY, JSON.stringify(records));
  return records;
}
