import { useEffect, useMemo, useState } from "react";
import { apiGet } from "../api.js";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await apiGet("/api/students");
        if (!cancelled) setStudents(list);
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q));
  }, [students, query]);

  return (
    <>
      <header className="content__header">
        <div>
          <h2>Student Directory</h2>
          <p>Loaded from the database via Express API.</p>
        </div>
        <input
          className="input"
          type="search"
          placeholder="Search by name or roll number"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      {error ? (
        <p className="status-message" style={{ color: "var(--absent)" }}>
          {error}
        </p>
      ) : null}

      <section className="panel">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Class</th>
                <th>Guardian</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5}>{students.length === 0 ? "Loading or no students — run seed." : "No matches."}</td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s._id}>
                    <td>{s.rollNo}</td>
                    <td>{s.name}</td>
                    <td>{s.className}</td>
                    <td>{s.guardian}</td>
                    <td>{s.phone}</td>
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
