import { useState } from "react";
import { companyProfile } from "../data/companyProfile";

export default function Services() {
  const { services } = companyProfile;
  const [open, setOpen] = useState("engineering");

  return (
    <div className="grid">
      <section className="card col12">
        <h1 className="h1">Services</h1>
        <p className="p">{services.scopeSummary}</p>
      </section>

      <section className="card col12">
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button style={{border: "1px solid blue",borderRadius: "10px" }} onClick={() => setOpen("engineering")}>Engineering Services</button>
          <button style={{border: "1px solid blue",borderRadius: "10px" }} onClick={() => setOpen("pm")}>Project Management</button>
        </div>

        <div style={{ marginTop: 12 }}>
          {open === "engineering" ? (
            <>
              <p className="p"><b>Major field:</b> {services.engineeringServices.majorField}</p>
              <ul>
                {services.engineeringServices.items.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <p className="p" style={{ marginTop: 10 }}><b>Supplementary Electrical/Mechanical services include:</b></p>
              <ul>
                {services.engineeringServices.supplementaryElectricalMechanical.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </>
          ) : (
            <p className="p">{services.projectManagement}</p>
          )}
        </div>
      </section>
    </div>
  );
}


