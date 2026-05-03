import { computeStats } from "../modules/attendance.js";

const metricContainer = document.getElementById("report-metrics");
const barsContainer = document.getElementById("distribution-bars");

if (metricContainer && barsContainer) {
  const stats = computeStats();
  const totalMarked = stats.totals.Present + stats.totals.Late + stats.totals.Absent;

  const metrics = [
    { label: "Present", value: stats.totals.Present },
    { label: "Late", value: stats.totals.Late },
    { label: "Absent", value: stats.totals.Absent },
    { label: "Overall Rate", value: `${stats.attendanceRate}%` }
  ];

  metricContainer.innerHTML = metrics
    .map(
      (item) => `
      <article class="card">
        <h4>${item.label}</h4>
        <p>${item.value}</p>
      </article>
    `
    )
    .join("");

  const bars = [
    { label: "Present", value: stats.totals.Present, css: "present" },
    { label: "Late", value: stats.totals.Late, css: "late" },
    { label: "Absent", value: stats.totals.Absent, css: "absent" }
  ];

  barsContainer.innerHTML = bars
    .map((bar) => {
      const pct = totalMarked === 0 ? 0 : ((bar.value / totalMarked) * 100).toFixed(1);
      return `
        <div class="bar">
          <div class="bar__meta">
            <span>${bar.label}</span>
            <span>${bar.value} (${pct}%)</span>
          </div>
          <div class="bar__track">
            <div class="bar__fill bar__fill--${bar.css}" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}
