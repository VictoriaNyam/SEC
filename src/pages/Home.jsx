import { Link } from "react-router-dom";
import { companyProfile } from "../data/companyProfile";

export default function Home() {
  const { brand, intro, services, projectExperience, contact } = companyProfile;

  return (
    <div className="grid">
      {/* HERO */}
      <section className="col12 hero">
        <div className="kicker">Engineering Consultancy</div>

        <h1 className="h1" style={{ marginTop: 10 }}>
          {brand.name}
        </h1>

        <p className="p" style={{ maxWidth: 920 }}>
          {brand.tagline}
        </p>

        <div className="btnRow">
          <Link to="/services" className="btn primary">Services</Link>
          <Link to="/projects" className="btn">Project Experience</Link>
          <Link to="/contact" className="btn">Contact</Link>
        </div>

        <div className="tagRow">
          <span className="tag">Civil/Structural</span>
          <span className="tag">Electrical</span>
          <span className="tag">Mechanical</span>
          <span className="tag">Project Management</span>
        </div>

        <div style={{ marginTop: 16 }} className="stats">
          <div className="stat">
            <div className="statVal">{projectExperience.length}</div>
            <div className="statLbl">Projects listed in company profile</div>
          </div>
          <div className="stat">
            <div className="statVal">{contact.phone}</div>
            <div className="statLbl">Phone</div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="card col8">
        <div className="sectionTitle">
          <h2 className="h2">Who we are</h2>
          <span className="sectionHint">From investigation to commissioning</span>
        </div>
        <hr className="hr" />
        {intro.map((t, idx) => (
          <p className="p" key={idx}>{t}</p>
        ))}
      </section>

      {/* CONTACT / ADDRESS */}
      <section className="card col4">
        <h2 className="h2">Office</h2>
        <hr className="hr" />
        <p className="p" style={{ marginTop: 0 }}>
          {contact.correspondenceAddress.officeAddress}
        </p>
        <p className="p">
          {contact.correspondenceAddress.poBox}, {contact.correspondenceAddress.city}
        </p>
        <div style={{ height: 10 }} />
        <p className="p"><b>Email:</b> {contact.email}</p>
        <p className="p"><b>Phone:</b> {contact.phone}</p>
      </section>

      {/* SERVICES */}
      <section className="card col6">
        <h2 className="h2">Engineering Services</h2>
        <p className="p">
          <b>Major field:</b> {services.engineeringServices.majorField}
        </p>
        <ul className="cleanList">
          {services.engineeringServices.items.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </section>

      <section className="card col6">
        <h2 className="h2">Project Management</h2>
        <p className="p">{services.projectManagement}</p>
      </section>
    </div>
  );
}
