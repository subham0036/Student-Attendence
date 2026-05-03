import { students } from "../../data/students.js";
import { getTodayAttendanceMap, getTodayDate } from "../modules/attendance.js";
import { upsertAttendanceRecord } from "../modules/storage.js";

const tableBody = document.getElementById("attendance-table-body");
const saveButton = document.getElementById("save-attendance-btn");
const saveMessage = document.getElementById("save-message");

if (tableBody && saveButton && saveMessage) {
  const todayMap = getTodayAttendanceMap();

  tableBody.innerHTML = students
    .map(
      (student) => `
      <tr>
        <td>${student.rollNo}</td>
        <td>${student.name}</td>
        <td>${student.className}</td>
        <td>
          <select data-student-id="${student.id}">
            <option value="Present" ${todayMap[student.id] === "Present" ? "selected" : ""}>Present</option>
            <option value="Late" ${todayMap[student.id] === "Late" ? "selected" : ""}>Late</option>
            <option value="Absent" ${todayMap[student.id] === "Absent" ? "selected" : ""}>Absent</option>
          </select>
        </td>
      </tr>
    `
    )
    .join("");

  saveButton.addEventListener("click", () => {
    const selectors = tableBody.querySelectorAll("select[data-student-id]");
    const entries = Array.from(selectors).map((selectEl) => ({
      studentId: Number(selectEl.dataset.studentId),
      status: selectEl.value
    }));

    upsertAttendanceRecord({
      date: getTodayDate(),
      entries
    });

    saveMessage.textContent = "Attendance saved successfully for today.";
  });
}
