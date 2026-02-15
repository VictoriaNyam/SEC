import { companyProfile } from "../data/companyProfile";

export default function Team() {
  return (
    <div className="grid">
      <section className="card col12">
        <h1 className="h1">Key Personnel</h1>
        <p className="p">
          The design team is described as compact but highly professional, using digital processing technology for accuracy and speed.
        </p>
      </section>

      {companyProfile.team.map((m) => (
        <section className="card col6" key={m.name}>
          <h2 style={{ marginTop: 0 }}>{m.name}</h2>
          <p className="p"><b>{m.role}</b></p>
          <p className="p">{m.summary}</p>

          {m.qualifications ? (
            <>
              {m.qualifications.academic?.length ? (
                <>
                  <p className="p"><b>Academic</b></p>
                  <ul>{m.qualifications.academic.map((x) => <li key={x}>{x}</li>)}</ul>
                </>
              ) : null}

              {m.qualifications.professional?.length ? (
                <>
                  <p className="p"><b>Professional</b></p>
                  <ul>{m.qualifications.professional.map((x) => <li key={x}>{x}</li>)}</ul>
                </>
              ) : null}
            </>
          ) : null}
        </section>
      ))}
    </div>
  );
}
