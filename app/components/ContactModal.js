"use client";

// Файл: app/components/ContactModal.js
// Имейл линкът в секцията contact + форма за запитване в прозорец.
// Линкът си остава mailto: без JavaScript, със Ctrl/Cmd/Shift или среден бутон
// работи като обикновен имейл линк. Само обикновеният ляв клик отваря формата.
// Изпраща към app/api/contact/route.js.

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const EMAIL = "hello@hrumstudio.online";

// Текстове на формата по език (lang проп). Telegram известията остават на английски.
const TEXT = {
  en: {
    errors: {
      bad_email: "Please check your email address.",
      bad_message: "Your message should be between 10 and 2000 characters.",
      bad_name: "Your name should be under 100 characters.",
      rate_limited: "Too many messages from your connection. Please write to us by email instead.",
    },
    defaultError: "Your message couldn't be sent.",
    connection: "Connection problem.",
    writeDirectly: "You can write directly to",
    eyebrow: "Contact",
    close: "Close",
    success: "Thanks — your message was sent. You'll get a reply by email.",
    name: "Name (optional)",
    email: "Email",
    message: "Message",
    sending: "Sending…",
    send: "Send message",
    note: "Your details are used only to reply to your message.",
    privacy: "Privacy policy",
    preferEmail: "Prefer email? Write to",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    title: "Send a message.",
  },
  bg: {
    errors: {
      bad_email: "Моля, проверете имейл адреса си.",
      bad_message: "Съобщението трябва да е между 10 и 2000 знака.",
      bad_name: "Името трябва да е под 100 знака.",
      rate_limited: "Твърде много съобщения от вашата връзка. Моля, пишете ни по имейл.",
    },
    defaultError: "Съобщението не можа да бъде изпратено.",
    connection: "Проблем с връзката.",
    writeDirectly: "Можете да пишете директно на",
    eyebrow: "Контакт",
    close: "Затвори",
    success: "Благодарим — съобщението е изпратено. Ще получите отговор по имейл.",
    name: "Име (по желание)",
    email: "Имейл",
    message: "Съобщение",
    sending: "Изпращане…",
    send: "Изпрати",
    note: "Данните ви се използват само за отговор на съобщението.",
    privacy: "Политика за поверителност",
    preferEmail: "Предпочитате имейл? Пишете на",
    copy: "Копирай",
    copied: "Копирано",
    copyFailed: "Неуспешно копиране",
    title: "Изпратете съобщение.",
  },
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled])';

// Props (по подразбиране = поведението на началната страница):
//   label     — текстът на линка
//   className — класът на линка
//   source    — откъде е съобщението (позволените стойности са в app/api/contact/route.js)
//   title     — заглавието на прозореца
//   lang      — "en" или "bg": езикът на текстовете във формата
export default function ContactModal({
  label = EMAIL,
  className = "contact-link",
  source = "homepage",
  title,
  lang = "en",
}) {
  const t = TEXT[lang] || TEXT.en;
  const heading = title ?? t.title;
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
        setError(t.errors[data.error] || t.defaultError);
        setStatus("error");
      }
    } catch {
      setError(`${t.connection} ${t.defaultError}`);
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(t.copied);
    } catch {
      setCopied(t.copyFailed);
    }
    setTimeout(() => setCopied(""), 2000);
  }

  const emailLine = (
    <p className="cm-alt">
      {t.preferEmail} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <button type="button" className="cm-copy" onClick={copyEmail}>
        {copied || t.copy}
      </button>
      <span className="cm-sr" aria-live="polite">
        {copied ? `${copied}: ${EMAIL}` : ""}
      </span>
    </p>
  );

  const dialog = (
    <div className="cm-overlay" lang={lang}>
      <div
        className="cm-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="cm-head">
          <div>
            <p className="cm-eyebrow">{t.eyebrow}</p>
            <h2 className="cm-title" id={titleId}>
              {heading}
            </h2>
          </div>
          <button type="button" className="cm-close" aria-label={t.close} onClick={close}>
            ×
          </button>
        </div>

        {status === "success" ? (
          <div className="cm-body">
            <p className="cm-status cm-status-ok" tabIndex={-1} role="status">
              {t.success}
            </p>
            <button type="button" className="btn btn-secondary cm-done" onClick={close}>
              {t.close}
            </button>
          </div>
        ) : (
          <form className="cm-body" onSubmit={submit}>
            <label className="cm-field">
              <span className="cm-label">{t.name}</span>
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
              <span className="cm-label">{t.email}</span>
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
              <span className="cm-label">{t.message}</span>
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
                {error} {t.writeDirectly}{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary cm-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? t.sending : t.send}
            </button>

            <p className="cm-note">
              {t.note}{" "}
              <a href={lang === "bg" ? "/bg/privacy" : "/privacy"} target="_blank" rel="noopener">{t.privacy}</a>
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
