"use client";

import { useEffect, useMemo, useState } from "react";
import type { Startup } from "./api/startups/route";

const SECTORS = ["All", "DevTools", "HealthTech", "FinTech", "EdTech", "Climate"];

export default function Page() {
  const [startups, setStartups] = useState<Startup[]>([]);
  const [sector, setSector] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const query = sector === "All" ? "" : `?sector=${encodeURIComponent(sector)}`;
    fetch(`/api/startups${query}`)
      .then((res) => res.json())
      .then((data: { startups: Startup[] }) => {
        setStartups(data.startups);
        setLoading(false);
      });
  }, [sector]);

  const totalRoles = useMemo(
    () => startups.reduce((sum, s) => sum + s.openRoles, 0),
    [startups]
  );
  const hiringCount = useMemo(
    () => startups.filter((s) => s.hiring).length,
    [startups]
  );

  return (
    <main className="page">
      <header className="header">
        <h1>Ecosystem Board</h1>
        <p>
          A small demo board connecting AI startups and open roles. The list below
          is served by a Node API route and filters by sector.
        </p>
      </header>

      <section className="stats">
        <div className="stat">
          <div className="num">{startups.length}</div>
          <div className="label">Startups listed</div>
        </div>
        <div className="stat">
          <div className="num">{totalRoles}</div>
          <div className="label">Open roles</div>
        </div>
        <div className="stat">
          <div className="num">{hiringCount}</div>
          <div className="label">Actively hiring</div>
        </div>
      </section>

      <nav className="chips">
        {SECTORS.map((s) => (
          <button
            key={s}
            className={s === sector ? "chip active" : "chip"}
            onClick={() => setSector(s)}
          >
            {s}
          </button>
        ))}
      </nav>

      {loading ? (
        <div className="loading">Loading startups...</div>
      ) : (
        <section className="grid">
          {startups.map((s) => (
            <article className="card" key={s.id}>
              <div className="top">
                <h2>{s.name}</h2>
                <span className="tag">{s.sector}</span>
              </div>
              <p className="tagline">{s.tagline}</p>
              <div className="meta">
                <span>
                  {s.stage} · {s.location}
                </span>
                {s.hiring ? (
                  <span className="hiring">{s.openRoles} open roles</span>
                ) : (
                  <span>Not hiring</span>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      <footer className="footer">
        Demo data seeded in the API route. Built with Next.js, TypeScript and
        Node API routes.
      </footer>
    </main>
  );
}
