import { useCallback, useEffect, useState } from "react";
import { apiGet, apiPut } from "../api.js";
import { todayLocalKey } from "../utils/date.js";

export default function Attendance() {
  const date = todayLocalKey();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await apiGet(`/api/attendance/date/${date}`);
      setRows(res.entries ?? res.defaultEntries ?? []);
      setMessage("");
    } catch (e) {
      setError(e.message);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => {
    load();
  }, [load]);

  function setStatus(studentId, status) {
    setRows((prev) =>
      prev.map((r) => (r.studentId === studentId ? { ...r, status } : r))
    );
  }

  async function handleSave() {
    setMessage("");
    setError("");
    try {
      await apiPut(`/api/attendance/date/${date}`, {
        entries: rows.map((r) => ({ studentId: r.studentId, status: r.status }))
      });
      setMessage("Attendance saved successfully for today.");
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <header className="content__header">
        <div>
          <h2>Daily Attendance Sheet</h2>
          <p>
            Today: <strong>{date}</strong> — persists in MongoDB.
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={handleSave} disabled={loading || rows.length === 0}>
          Save Attendance
        </button>
      </header>

      {error ? (
        <p className="status-message" style={{ color: "var(--absent)" }}>
          {error}
        </p>
      ) : null}
      {message ? <p className="status-message">{message}</p> : null}

      <section className="panel">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Class</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4}>Loading…</td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={4}>No students. Seed the database.</td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.studentId}>
                    <td>{r.rollNo}</td>
                    <td>{r.name}</td>
                    <td>{r.className}</td>
                    <td>
                      <select value={r.status} onChange={(e) => setStatus(r.studentId, e.target.value)}>
                        <option value="Present">Present</option>
                        <option value="Late">Late</option>
                        <option value="Absent">Absent</option>
                      </select>
                    </td>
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
