import { useState } from "react";
import api from "../api/axios.js";
import SectionTitle from "./SectionTitle.jsx";

const initial = { name: "", email: "", message: "" };
const field =
  "w-full mt-2 bg-transparent border border-slate/35 rounded-sm px-4 py-3 outline-none transition-[border-color,box-shadow] focus:border-amber focus:shadow-[0_0_0_3px_rgb(var(--c-amber)/0.18)]";

const ContactForm = ({ email }) => {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await api.post("/contact", form);
      setStatus("sent");
      setForm(initial);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-panel/50 border-t border-slate/15">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <SectionTitle title="Contact" note="Have a project or role in mind? Send a message." />

        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div className="reveal">
            <p className="font-display text-3xl sm:text-4xl leading-tight">Let's work on something together.</p>
            {email && (
              <p className="mt-6 text-slate">
                Prefer email?{" "}
                <a href={`mailto:${email}`} className="text-amber underline underline-offset-4 break-all">
                  {email}
                </a>
              </p>
            )}
          </div>

          <form onSubmit={onSubmit} className="reveal space-y-6 max-w-xl" style={{ "--d": "0.12s" }}>
            <label className="block text-sm text-slate" htmlFor="name">
              Your name
              <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className={`${field} text-paper`} />
            </label>
            <label className="block text-sm text-slate" htmlFor="email">
              Your email
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className={`${field} text-paper`} />
            </label>
            <label className="block text-sm text-slate" htmlFor="message">
              Message
              <textarea id="message" name="message" required rows={5} value={form.message} onChange={onChange} className={`${field} text-paper`} />
            </label>

            <button
              type="submit"
              disabled={status === "sending"}
              className="px-7 py-3 bg-amber text-ink text-sm font-semibold rounded-full hover:scale-[1.04] active:scale-95 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <div aria-live="polite">
              {status === "sent" && <p className="text-teal">Message sent. I'll reply as soon as I can.</p>}
              {status === "error" && (
                <p className="text-red-500">The message didn't send. Check your connection and try again.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
