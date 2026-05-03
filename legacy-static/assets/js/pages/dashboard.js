import { computeStats, getRecentActivity } from "../modules/attendance.js";

const statsContainer = document.getElementById("stats-cards");
const activityBody = document.getElementById("recent-activity-body");

if (statsContainer && activityBody) {
  const stats = computeStats();
  const cards = [
    { title: "Total Students", value: stats.totalStudents },
    { title: "Attendance Days", value: stats.totalDays },
    { title: "Present Count", value: stats.totals.Present },
    { title: "Attendance Rate", value: `${stats.attendanceRate}%` }
  ];

  statsContainer.innerHTML = cards
    .map(
      (card) => `
      <article class="card">
        <h4>${card.title}</h4>
        <p>${card.value}</p>
      </article>
    `
    )
    .join("");

  const activity = getRecentActivity();
  activityBody.innerHTML = activity.length
    ? activity
        .map(
          (item) => `
          <tr>
            <td>${item.studentName}</td>
            <td>${item.className}</td>
            <td><span class="status-chip status-chip--${item.status.toLowerCase()}">${item.status}</span></td>
            <td>${item.date}</td>
          </tr>
        `
        )
        .join("")
    : `<tr><td colspan="4">No attendance data found. Start by marking attendance.</td></tr>`;
}
