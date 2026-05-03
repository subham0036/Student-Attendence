import { useEffect, useState } from "react";
import { apiGet } from "../api.js";
import { formatDisplayDate } from "../utils/date.js";

function statusClass(status) {
  return `status-chip status-chip--${String(status).toLowerCase()}`;
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await apiGet("/api/stats/dashboard");
        if (!cancelled) setData(res);
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const cards = data
    ? [
        { title: "Total Students", value: data.totalStudents },
        { title: "Attendance Days", value: data.totalDays },
        { title: "Present Count", value: data.totals.Present },
        { title: "Attendance Rate", value: `${data.attendanceRate}%` }
      ]
    : [];

  return (
    <>
      <header className="content__header">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Monitor attendance health and daily progress (data from MongoDB).</p>
        </div>
        <div className="pill">Academic Session 2026</div>
      </header>

      {error ? (
        <p className="status-message" style={{ color: "var(--absent)" }}>
          {error} — start the API and MongoDB, then run <code>npm run seed</code> in <code>server/</code>.
        </p>
      ) : null}

      <section className="grid grid--cards">
        {cards.map((c) => (
          <article key={c.title} className="card">
            <h4>{c.title}</h4>
            <p>{data ? c.value : "—"}</p>
          </article>
        ))}
      </section>

      <section className="panel">
        <div className="panel__header">
          <h3>Recent Attendance Activity</h3>
          <small>{formatDisplayDate()}</small>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Class</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {!data ? (
                <tr>
                  <td colSpan={4}>Loading…</td>
                </tr>
              ) : data.recentActivity.length === 0 ? (
                <tr>
                  <td colSpan={4}>No attendance data yet. Mark attendance on the Attendance page.</td>
                </tr>
              ) : (
                data.recentActivity.map((row, i) => (
                  <tr key={`${row.date}-${row.studentName}-${i}`}>
                    <td>{row.studentName}</td>
                    <td>{row.className}</td>
                    <td>
                      <span className={statusClass(row.status)}>{row.status}</span>
                    </td>
                    <td>{row.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
