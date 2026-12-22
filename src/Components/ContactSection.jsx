"use client";

import { useState } from "react";
import { FaGithub, FaWhatsapp, FaEnvelope, FaDownload, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { mascot } from "@/lib/mascotCue";

const FORM_ENDPOINT = "https://formspree.io/f/mbdbdwyj";
const EMAIL = "abdullah.web7072@gmail.com";
const PROJECT_TYPES = ["Web application", "Frontend / UI", "API & database", "Something else"];

const LINKS = [
  { Icon: FaEnvelope, title: "Email", sub: EMAIL, href: `mailto:${EMAIL}` },
  {
    Icon: FaWhatsapp,
    title: "WhatsApp",
    sub: "Chat with me directly",
    href: `https://wa.me/923097072082?text=${encodeURIComponent("Hi Abdullah, I’d like to talk about a project.")}`,
  },
  { Icon: FaGithub, title: "GitHub", sub: "github.com/abdullahweb7072", href: "https://github.com/abdullahweb7072" },
  { Icon: FaDownload, title: "Résumé", sub: "Download CV (PDF)", href: "/Abdullah_Babar_CV.pdf", download: true },
  { Icon: FaMapMarkerAlt, title: "Location", sub: "Multan, Pakistan (UTC+5)" },
  { Icon: FaClock, title: "Response time", sub: "Usually replies within 24–48 hours" },
];

const FIELD =
  "mt-2 w-full rounded-xl border border-[var(--foreground)]/15 bg-[var(--foreground)]/[0.04] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground)]/35 focus:border-accent focus:ring-4 focus:ring-accent/15";

export default function ContactSection() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    mascot.mood("thinking", { text: "Sending your message…" });

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Send failed");
      form.reset();
      setStatus("sent");
      mascot.celebrate("Message sent! Thank you.");
    } catch {
      setStatus("error");
      mascot.mood("sad", { text: "Oops, that didn’t send.", ms: 4000 });
    }
  };

  return (
    <section id="contact" className="relative mx-auto mt-28 max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6 md:mt-40">
      <h2 className="text-center text-4xl font-black tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
        Have an idea? <span className="block text-accent-text">Let’s build it.</span>
      </h2>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* direct channels */}
        <ul className="border-t border-[var(--foreground)]/10">
          {LINKS.map(({ Icon, title, sub, href, download }) => {
            const Row = href ? "a" : "div";
            const props = href
              ? { href, download, ...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" }) }
              : {};
            return (
              <li key={title} className="border-b border-[var(--foreground)]/10">
                <Row {...props} className="flex items-center gap-4 py-5 hover:text-accent-text">
                  <Icon className="shrink-0 text-lg" />
                  <span className="min-w-0">
                    <span className="block font-semibold">{title}</span>
                    <span className="block truncate text-sm opacity-60">{sub}</span>
                  </span>
                </Row>
              </li>
            );
          })}
        </ul>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-[32px] border border-[var(--foreground)]/10 bg-[var(--foreground)]/[0.03] p-6 sm:p-10"
        >
          <input type="hidden" name="_subject" value="New portfolio inquiry" />
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

          <div className="grid gap-6 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Name
              <input name="name" required autoComplete="name" placeholder="Your name" className={FIELD}
                data-mascot-look data-mascot-say="Hi! What should I call you?" />
            </label>
            <label className="text-sm font-medium">
              Email
              <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" className={FIELD}
                data-mascot-look data-mascot-say="Where can I reply?" />
            </label>
          </div>

          <fieldset>
            <legend className="mb-3 text-sm font-medium">What do you need? (optional)</legend>
            <div className="flex flex-wrap gap-2.5">
              {PROJECT_TYPES.map((type) => (
                <label key={type} className="cursor-pointer">
                  <input type="radio" name="project_type" value={type} className="peer sr-only" />
                  <span className="inline-flex rounded-full border border-[var(--foreground)]/15 px-4 py-2 text-sm peer-checked:border-accent peer-checked:bg-accent/10 peer-checked:text-accent-text peer-focus-visible:ring-2 peer-focus-visible:ring-accent/50">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block text-sm font-medium">
            Project details
            <textarea name="message" rows={6} required placeholder="Tell me about your goals, scope and timeline..."
              className={`${FIELD} resize-none`} data-mascot-look data-mascot-say="Tell me about your idea." />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-4 text-sm font-semibold text-white disabled:opacity-70"
          >
            {status === "sending" ? "Sending message..." : "Send message"}
          </button>

          <p role="status" className="text-center text-sm">
            {status === "sent" && "Message sent. I’ll get back to you shortly."}
            {status === "error" && "Your message didn’t send. Please try again or email me."}
          </p>
        </form>
      </div>
    </section>
  );
}