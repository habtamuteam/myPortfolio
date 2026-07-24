import { useState } from "react";
import { Mail } from "lucide-react";
import { contactEmail } from "../data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Hook this up to an email service (e.g. EmailJS, Formspree) when ready.
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto w-[90%] max-w-6xl">
        <h2 className="mb-8 text-3xl font-bold text-white">Contact Me</h2>
        <p className="mb-6 text-center text-white/90">
          Or reach me directly at{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
          >
            <Mail size={16} />
            {contactEmail}
          </a>
        </p>
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-xl flex-col gap-4 rounded-xl bg-black/50 p-8 md:p-10"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
            className="rounded-md border border-neutral-700 bg-neutral-800 px-4 py-3 text-white/90 placeholder:text-white/40 focus:border-accent focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
            className="rounded-md border border-neutral-700 bg-neutral-800 px-4 py-3 text-white/90 placeholder:text-white/40 focus:border-accent focus:outline-none"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            className="rounded-md border border-neutral-700 bg-neutral-800 px-4 py-3 text-white/90 placeholder:text-white/40 focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-accent px-6 py-3 font-bold text-accent-dark transition-colors duration-300 hover:bg-neutral-200"
          >
            Send Message
          </button>
          {sent && (
            <p className="text-center text-accent">
              Thank you for your message!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
