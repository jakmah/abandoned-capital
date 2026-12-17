"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  buttonClassName?: string;
  /** "dark" (default) for dark backgrounds, "light" for light ones */
  tone?: "dark" | "light";
};

type Status = "idle" | "sending" | "sent" | "error";

const ERRORS: Record<string, string> = {
  captcha: "Please complete the verification and try again.",
  invalid: "Please fill in your name, a valid email and a message.",
};

export default function ContactForm({
  className = "space-y-6",
  labelClassName = "block text-xs tracking-widest uppercase text-white/30 mb-2",
  inputClassName = "w-full bg-transparent border-b border-white/10 focus:border-gold/50 text-white/70 py-3 text-sm outline-none transition-colors",
  buttonClassName = "mt-4 px-10 py-3 border border-gold/30 text-gold text-xs tracking-[0.3em] uppercase hover:bg-gold/10 transition-all duration-300 disabled:opacity-40",
  tone = "dark",
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [widgetKey, setWidgetKey] = useState(0);

  useEffect(() => {
    import("altcha");
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    if (!data.altcha) {
      setStatus("error");
      setError(ERRORS.captcha);
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        formRef.current?.reset();
      } else {
        setStatus("error");
        setError(ERRORS[json.error] ?? "The message could not be sent. Please email info@abandoned.capital.");
      }
    } catch {
      setStatus("error");
      setError("The message could not be sent. Please email info@abandoned.capital.");
    }
    setWidgetKey((k) => k + 1);
  }

  if (status === "sent") {
    return (
      <div className={className} role="status">
        <p className={tone === "dark" ? "text-white/70 text-sm" : "text-current text-sm"}>
          Thank you. Your message has been received.
        </p>
      </div>
    );
  }

  const altchaVars = (
    tone === "dark"
      ? {
          "--altcha-color-base": "transparent",
          "--altcha-color-base-content": "rgba(255,255,255,.7)",
          "--altcha-border-color": "rgba(255,255,255,.12)",
          "--altcha-color-primary": "#C9A84C",
          "--altcha-border-radius": "0",
          "--altcha-max-width": "100%",
        }
      : {
          "--altcha-border-radius": "0",
          "--altcha-max-width": "100%",
        }
  ) as unknown as React.CSSProperties;

  return (
    <form ref={formRef} className={className} onSubmit={onSubmit} noValidate={false}>
      <div>
        <label htmlFor="cf-name" className={labelClassName}>Name</label>
        <input id="cf-name" name="name" type="text" required maxLength={200} autoComplete="name" className={inputClassName} placeholder="Your full name" />
      </div>
      <div>
        <label htmlFor="cf-email" className={labelClassName}>Email</label>
        <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClassName} placeholder="your@email.com" />
      </div>
      <div>
        <label htmlFor="cf-subject" className={labelClassName}>Subject</label>
        <input id="cf-subject" name="subject" type="text" maxLength={200} className={inputClassName} placeholder="Inquiry subject" />
      </div>
      <div>
        <label htmlFor="cf-message" className={labelClassName}>Message</label>
        <textarea id="cf-message" name="message" rows={4} required maxLength={5000} className={`${inputClassName} resize-none`} placeholder="Your message..." />
      </div>
      {/* Honeypot — hidden from people, filled by bots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div style={altchaVars}>
        <altcha-widget key={widgetKey} challenge="/api/altcha" name="altcha" auto="onfocus" language="en" />
      </div>
      <button type="submit" disabled={status === "sending"} className={buttonClassName}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-400/90">{error}</p>
      )}
    </form>
  );
}
