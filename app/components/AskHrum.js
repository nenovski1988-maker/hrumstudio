"use client";

// Файл: app/components/AskHrum.js
// Чатбот „Ask HRUM“: бутон долу вдясно, панелът се отваря само при клик.
// Говори с app/api/ask/route.js. Историята е само в паметта на страницата.

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const GREETING =
  "Hi, I'm the AI assistant of HRUM STUDIO. Ask me about the studio's work, products or what it can build for you.";

const hasCyrillic = (s) => /[а-яё]/i.test(s || "");

// Видимо ли е още hero интрото?
function introVisible() {
  const el = document.getElementById("hero-intro");
  if (!el) return false;
  const cs = window.getComputedStyle(el);
  return cs.display !== "none" && cs.visibility !== "hidden";
}

export default function AskHrum() {
  const pathname = usePathname();
  const hidden = pathname?.startsWith("/demo");

  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: GREETING, kind: "greeting" },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [leadSent, setLeadSent] = useState(false);

  const inputRef = useRef(null);
  const toggleRef = useRef(null);
  const logRef = useRef(null);

  // Бутонът се появява чак след като интрото е скрито (или го няма)
  useEffect(() => {
    if (hidden) return;
    let id;
    const check = () => {
      const visible = introVisible();
      setReady(!visible);
      if (!visible) clearInterval(id);
    };
    const first = setTimeout(check, 0);
    id = setInterval(check, 250);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [pathname, hidden]);

  // Фокус в полето при отваряне, Esc затваря
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Скрол до последното съобщение
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, open]);

  if (hidden || !ready) return null;

  async function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);

    const bg = hasCyrillic(text);
    // Към API пращаме само истинския разговор (без поздрава и служебните редове)
    const history = next
      .filter((m) => !m.kind)
      .map(({ role, content }) => ({ role, content }));

    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history, leadSent }),
      });
      const data = await r.json().catch(() => ({}));

      if (!r.ok || !data.text) {
        const msg =
          r.status === 429
            ? bg
              ? "Твърде много съобщения за момента. Опитайте по-късно или пишете на hello@hrumstudio.online."
              : "Too many messages right now. Please try again later or write to hello@hrumstudio.online."
            : bg
              ? "Нещо се обърка. Можете да пишете директно на hello@hrumstudio.online."
              : "Something went wrong. You can write directly to hello@hrumstudio.online.";
        setMessages((m) => [...m, { role: "assistant", content: msg, kind: "error" }]);
        return;
      }

      const add = [{ role: "assistant", content: data.text }];
      if (data.lead) {
        setLeadSent(true);
        add.push({
          role: "assistant",
          kind: "notice",
          content: bg
            ? "Запитването е изпратено до HRUM STUDIO."
            : "Your request was sent to HRUM STUDIO.",
        });
      }
      setMessages((m) => [...m, ...add]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          kind: "error",
          content: bg
            ? "Няма връзка. Проверете интернета или пишете на hello@hrumstudio.online."
            : "Connection problem. Check your internet or write to hello@hrumstudio.online.",
        },
      ]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="ask">
      {open && (
        <div
          className="ask-panel"
          id="ask-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ask-title"
        >
          <div className="ask-head">
            <div>
              <p className="ask-title" id="ask-title">
                Ask HRUM
              </p>
              <p className="ask-sub">AI assistant</p>
            </div>

            <button
              type="button"
              className="ask-close"
              aria-label="Close chat"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
            >
              ×
            </button>
          </div>

          <div
            className="ask-log"
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((m, i) => (
              <p
                key={i}
                className={`ask-msg ask-msg-${m.role}${m.kind ? ` ask-msg-${m.kind}` : ""}`}
              >
                {m.role === "user" && <span className="sr-only">You: </span>}
                {m.content}
              </p>
            ))}

            {busy && (
              <p className="ask-typing" aria-label="Assistant is typing">
                typing…
              </p>
            )}
          </div>

          <form className="ask-form" onSubmit={send}>
            <label htmlFor="ask-input" className="sr-only">
              Your message
            </label>
            <input
              id="ask-input"
              ref={inputRef}
              className="ask-input"
              type="text"
              autoComplete="off"
              maxLength={600}
              placeholder="Type your question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="ask-send"
              disabled={busy || !input.trim()}
            >
              Send
            </button>
          </form>

          <p className="ask-note">
            AI assistant. Your messages are processed by Anthropic to answer you. Don’t share sensitive data.{" "}
            <a href={pathname?.startsWith("/bg") ? "/bg/privacy" : "/privacy"}>Privacy</a>
          </p>
        </div>
      )}

      <button
        type="button"
        ref={toggleRef}
        className="ask-toggle"
        aria-expanded={open}
        aria-controls="ask-panel"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Ask HRUM"}
      </button>
    </div>
  );
}
