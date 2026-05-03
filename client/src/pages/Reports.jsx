import { useEffect, useState } from "react";
import { apiGet } from "../api.js";

export default function Reports() {
  const [rep, setRep] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await apiGet("/api/stats/reports");
        if (!cancelled) setRep(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const barCss = { Present: "present", Late: "late", Absent: "absent" };

  return (
    <>
      <header className="content__header">
        <div>
          <h2>Attendance Reports</h2>
          <p>Summarized from MongoDB attendance sheets.</p>
        </div>
      </header>

      {error ? (
        <p className="status-message" style={{ color: "var(--absent)" }}>
          {error}
        </p>
      ) : null}

      <section className="grid grid--cards">
        {!rep ? (
          <article className="card">
            <h4>Loading</h4>
            <p>…</p>
          </article>
        ) : (
          rep.metrics.map((m) => (
            <article key={m.label} className="card">
              <h4>{m.label}</h4>
              <p>{m.value}</p>
            </article>
          ))
        )}
      </section>

      <section className="panel">
        <div className="panel__header">
          <h3>Status Distribution</h3>
        </div>
        <div className="bars">
          {!rep ? (
            <p style={{ margin: 0, color: "var(--muted)" }}>Loading…</p>
          ) : (
            rep.bars.map((b) => (
              <div key={b.label} className="bar">
                <div className="bar__meta">
                  <span>{b.label}</span>
                  <span>
                    {b.value} ({b.pct}%)
                  </span>
                </div>
                <div className="bar__track">
                  <div
                    className={`bar__fill bar__fill--${barCss[b.label]}`}
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
