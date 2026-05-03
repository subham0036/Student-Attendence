import "dotenv/config";
import mongoose from "mongoose";
import Student from "../models/Student.js";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentAttendance";

const seedStudents = [
  { rollNo: "A-101", name: "Aarav Sharma", className: "10-A", guardian: "Rahul Sharma", phone: "9876543210" },
  { rollNo: "A-102", name: "Diya Verma", className: "10-A", guardian: "Sunita Verma", phone: "9876543211" },
  { rollNo: "A-103", name: "Kabir Mehta", className: "10-A", guardian: "Rohit Mehta", phone: "9876543212" },
  { rollNo: "B-201", name: "Ishita Singh", className: "9-B", guardian: "Vikram Singh", phone: "9876543213" },
  { rollNo: "B-202", name: "Reyansh Patel", className: "9-B", guardian: "Anil Patel", phone: "9876543214" },
  { rollNo: "B-203", name: "Saanvi Gupta", className: "9-B", guardian: "Kamal Gupta", phone: "9876543215" },
  { rollNo: "C-301", name: "Advait Nair", className: "8-C", guardian: "Harish Nair", phone: "9876543216" },
  { rollNo: "C-302", name: "Myra Iyer", className: "8-C", guardian: "Priya Iyer", phone: "9876543217" }
];

await mongoose.connect(MONGO_URI);

const existing = await Student.countDocuments();
if (existing > 0) {
  console.log(`Skip seed: ${existing} student(s) already in database`);
  await mongoose.disconnect();
  process.exit(0);
}

await Student.insertMany(seedStudents);
console.log(`Seeded ${seedStudents.length} students`);
await mongoose.disconnect();
process.exit(0);
