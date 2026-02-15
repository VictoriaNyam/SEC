import { companyProfile } from "../data/companyProfile";

export default function About() {
  return (
    <div className="card">
      <h1 className="h1">About</h1>
      {companyProfile.intro.map((t, idx) => (
        <p className="p" key={idx}>{t}</p>
      ))}
    </div>
  );
}
