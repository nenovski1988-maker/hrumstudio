"use client";

// Файл: app/components/ContactModal.js
// Имейл линкът в секцията contact + форма за запитване в прозорец.
// Линкът си остава mailto: без JavaScript, със Ctrl/Cmd/Shift или среден бутон
// работи като обикновен имейл линк. Само обикновеният ляв клик отваря формата.
// Изпраща към app/api/contact/route.js.

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const EMAIL = "hello@hrumstudio.online";

const ERRORS = {
  bad_email: "Please check your email address.",
  bad_message: "Your message should be between 10 and 2000 characters.",
  bad_name: "Your name should be under 100 characters.",
  rate_limited: "Too many messages from your connection. Please write to us by email instead.",
};
const DEFAULT_ERROR = "Your message couldn't be sent.";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled])';

// Props (по подразбиране = поведението на началната страница):
//   label     — текстът на линка
//   className — класът на линка
//   source    — откъде е съобщението (позволените стойности са в app/api/contact/route.js)
//   title     — заглавието на прозореца
export default function ContactModal({
  label = EMAIL,
  className = "contact-link",
  source = "homepage",
  title = "Send a message.",
}) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });

  const linkRef = useRef(null);
  const dialogRef = useRef(null);
  const firstRef = useRef(null);
  const openedAt = useRef(0);

  function close() {
    setOpen(false);
    if (status === "success") {
      setStatus("idle");
      setForm({ name: "", email: "", message: "", website: "" });
    }
    linkRef.current?.focus();
  }

  function onLinkClick(e) {
    // Само обикновен ляв клик; всичко друго оставяме на браузъра (mailto)
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openedAt.current = performance.now();
    if (status === "error") setStatus("idle");
    setOpen(true);
  }

  // Докато е отворено: спрян скрол (без подскачане), фокус вътре, Esc и Tab
  useEffect(() => {
    if (!open) return;

    const html = document.documentElement;
    const body = document.body;
    const prev = { overflow: html.style.overflow, padding: body.style.paddingRight };
    // Компенсираме ширината на изчезналата лента за скрол, за да не подскача страницата
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (scrollbar > 0) {
      body.style.paddingRight = `${scrollbar}px`;
      html.style.setProperty("--scrollbar-comp", `${scrollbar}px`); // за fixed елементи (Ask HRUM)
    }

    firstRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!dialogRef.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prev.overflow;
      body.style.paddingRight = prev.padding;
      html.style.removeProperty("--scrollbar-comp");
    };
    // close() чете само status; пускаме ефекта наново единствено при отваряне/затваряне
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // След успех/грешка фокусът отива на съобщението за състоянието
  useEffect(() => {
    if (!open || (status !== "success" && status !== "error")) return;
    dialogRef.current?.querySelector(".cm-status")?.focus();
  }, [status, open]);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...form,
          source,
          t: Math.round(performance.now() - openedAt.current),
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (data.ok) {
        setStatus("success");
      } else {
        setError(ERRORS[data.error] || DEFAULT_ERROR);
        setStatus("error");
      }
    } catch {
      setError("Connection problem. " + DEFAULT_ERROR);
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("Copied");
    } catch {
      setCopied("Copy failed");
    }
    setTimeout(() => setCopied(""), 2000);
  }

  const emailLine = (
    <p className="cm-alt">
      Prefer email? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <button type="button" className="cm-copy" onClick={copyEmail}>
        {copied || "Copy"}
      </button>
      <span className="cm-sr" aria-live="polite">
        {copied ? `${copied}: ${EMAIL}` : ""}
      </span>
    </p>
  );

  const dialog = (
    <div className="cm-overlay">
      <div
        className="cm-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="cm-head">
          <div>
            <p className="cm-eyebrow">Contact</p>
            <h2 className="cm-title" id={titleId}>
              {title}
            </h2>
          </div>
          <button type="button" className="cm-close" aria-label="Close" onClick={close}>
            ×
          </button>
        </div>

        {status === "success" ? (
          <div className="cm-body">
            <p className="cm-status cm-status-ok" tabIndex={-1} role="status">
              Thanks — your message was sent. You&apos;ll get a reply by email.
            </p>
            <button type="button" className="btn btn-secondary cm-done" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <form className="cm-body" onSubmit={submit}>
            <label className="cm-field">
              <span className="cm-label">Name (optional)</span>
              <input
                ref={firstRef}
                className="cm-input"
                type="text"
                name="name"
                autoComplete="name"
                maxLength={100}
                value={form.name}
                onChange={update("name")}
              />
            </label>

            <label className="cm-field">
              <span className="cm-label">Email</span>
              <input
                className="cm-input"
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={200}
                value={form.email}
                onChange={update("email")}
              />
            </label>

            <label className="cm-field">
              <span className="cm-label">Message</span>
              <textarea
                className="cm-input cm-textarea"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={6}
                value={form.message}
                onChange={update("message")}
              />
            </label>

            {/* Honeypot: скрито от хора, ботовете го попълват */}
            <div className="cm-hp" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={update("website")}
                />
              </label>
            </div>

            {status === "error" && (
              <p className="cm-status cm-status-error" tabIndex={-1} role="alert">
                {error} You can write directly to{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary cm-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <p className="cm-note">
              Your details are used only to reply to your message.
            </p>

            {emailLine}
          </form>
        )}
      </div>
    </div>
  );

  return (
    <>
      <a
        ref={linkRef}
        className={className}
        href={`mailto:${EMAIL}`}
        onClick={onLinkClick}
        aria-haspopup="dialog"
      >
        {label}
      </a>
      {open && createPortal(dialog, document.body)}
    </>
  );
}
