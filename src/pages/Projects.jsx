import { useMemo, useState } from "react";
import { companyProfile } from "../data/companyProfile";

export default function Projects() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return companyProfile.projectExperience;
    return companyProfile.projectExperience.filter((p) =>
      p.toLowerCase().includes(query)
    );
  }, [q]);

  return (
    <div className="card">
      <h1 className="h1">Project Experience</h1>

      <div style={{ margin: "10px 0 14px" }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects (e.g., Kaduna, Abuja, Faith Academy...)"
          style={{ width: "100%", padding: 10, borderRadius: 10 }}
        />
      </div>

      <p className="p">Showing {filtered.length} of {companyProfile.projectExperience.length}</p>

      <ul style={{ marginTop: 10 }}>
        {filtered.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}
