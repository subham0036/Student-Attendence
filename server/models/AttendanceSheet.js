import mongoose from "mongoose";

const entrySchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    status: { type: String, enum: ["Present", "Late", "Absent"], required: true }
  },
  { _id: false }
);

const attendanceSheetSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, unique: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    entries: { type: [entrySchema], required: true, validate: [(v) => v.length > 0, "entries required"] }
  },
  { timestamps: true }
);

export default mongoose.model("AttendanceSheet", attendanceSheetSchema);
