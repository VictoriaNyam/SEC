import { useMemo, useState } from "react";
import { companyProfile } from "../data/companyProfile";

export default function Contact() {
  const { contact } = companyProfile;

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  }, [form]);

  const canSubmit = Object.keys(errors).length === 0;

  const onSubmit = (ev) => {
    ev.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!canSubmit) return;

    // No backend assumed. We use mailto as a safe front-end-only option.
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="grid">
      <section className="card col6">
        <h1 className="h1">Contact</h1>

        <p className="p"><b>Correspondence:</b> {contact.correspondenceAddress.attention}</p>
        <p className="p">{contact.correspondenceAddress.poBox}, {contact.correspondenceAddress.city}</p>
        <p className="p">{contact.correspondenceAddress.officeAddress}</p>

        <p className="p" style={{ marginTop: 12 }}><b>Phone:</b> {contact.phone}</p>
        <p className="p"><b>Email:</b> {contact.email}</p>
        <p className="p"><b>Bankers:</b> {contact.bankers}</p>
      </section>

      <section className="card col6">
        <h2 style={{ marginTop: 0 }}>Send a message</h2>
        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: 10 }}>
            <input
              value={form.name}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Your name"
              style={{ width: "100%", padding: 10, borderRadius: 10 }}
            />
            {touched.name && errors.name ? <small>{errors.name}</small> : null}
          </div>

          <div style={{ marginBottom: 10 }}>
            <input
              value={form.email}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="Your email"
              style={{ width: "100%", padding: 10, borderRadius: 10 }}
            />
            {touched.email && errors.email ? <small>{errors.email}</small> : null}
          </div>

          <div style={{ marginBottom: 10 }}>
            <textarea
              value={form.message}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder="Message"
              rows={6}
              style={{ width: "100%", padding: 10, borderRadius: 10 }}
            />
            {touched.message && errors.message ? <small>{errors.message}</small> : null}
          </div>

          <button type="submit" disabled={!canSubmit}>
            Send (opens email)
          </button>

          <p className="p" style={{ marginTop: 10, fontSize: 13, opacity: 0.8 }}>
            This uses your email app (no backend assumed).
          </p>
        </form>
      </section>
    </div>
  );
}
