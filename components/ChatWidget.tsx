"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDummyReply, SUGGESTIONS, WELCOME } from "@/lib/dummyAgent";
import { PANEL_EVENT } from "./PrequalWidget";

// "center": first-visit modal in the middle of the page. "docked": reopened from the round
// button, as a panel above it. "minimized": only the round button shows.
type Mode = "hidden" | "center" | "docked" | "minimized";
type Message = { id: number; role: "user" | "assistant"; text: string };

const SEEN_KEY = "gc-chat-seen";
const HISTORY_KEY = "gc-chat-history";
const OPEN_DELAY_MS = 1200;

const store = {
  get(key: string, session = false) {
    try {
      return (session ? sessionStorage : localStorage).getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string, session = false) {
    try {
      (session ? sessionStorage : localStorage).setItem(key, value);
    } catch {
      /* storage blocked: the widget still works for this page view */
    }
  },
};

export default function ChatWidget() {
  const [mode, setMode] = useState<Mode>("hidden");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false); // dots before a reply
  const [busy, setBusy] = useState(false); // until the reply has finished typing out
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nextId = useRef(1);

  // First visit opens in the centre after a short pause; later visits start minimised.
  useEffect(() => {
    const saved = store.get(HISTORY_KEY, true);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Message[];
        setMessages(parsed);
        nextId.current = parsed.reduce((m, x) => Math.max(m, x.id), 0) + 1;
      } catch {
        /* ignore a corrupt history */
      }
    }
    if (store.get(SEEN_KEY)) {
      setMode("minimized");
      return;
    }
    const t = setTimeout(() => setMode("center"), OPEN_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    store.set(HISTORY_KEY, JSON.stringify(messages), true);
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const open = mode === "center" || mode === "docked";

  // Only one floating panel at a time: opening the chat closes the Pre-Qual Pack panel and vice versa
  useEffect(() => {
    if (open) window.dispatchEvent(new CustomEvent(PANEL_EVENT, { detail: "chat" }));
  }, [open]);
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "chat") setMode((m) => (m === "center" || m === "docked" ? "minimized" : m));
    };
    window.addEventListener(PANEL_EVENT, onOther);
    return () => window.removeEventListener(PANEL_EVENT, onOther);
  }, []);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const minimize = useCallback(() => {
    store.set(SEEN_KEY, "1");
    setMode("minimized");
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && minimize();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, minimize]);

  // Lock page scroll behind the centred modal
  useEffect(() => {
    if (mode !== "center") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mode]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || busy) return;
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text: clean }]);
    setInput("");
    setTyping(true);
    setBusy(true);

    // Dummy agent: wait briefly, then type the canned reply out word by word.
    const reply = getDummyReply(clean);
    const id = nextId.current++;
    const words = reply.split(/(\s+)/);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id, role: "assistant", text: "" }]);
      let i = 0;
      const timer = setInterval(() => {
        i += 2;
        const partial = words.slice(0, i).join("");
        setMessages((m) => m.map((x) => (x.id === id ? { ...x, text: partial } : x)));
        if (i >= words.length) {
          clearInterval(timer);
          setBusy(false);
        }
      }, 35);
    }, 700);
  };

  if (mode === "hidden") return null;

  return (
    <>
      {mode === "center" && <div className="chat-backdrop" onClick={minimize} aria-hidden="true" />}

      {open && (
        <section
          className={`chat-window is-${mode}`}
          role="dialog"
          aria-modal={mode === "center"}
          aria-labelledby="chat-title"
        >
          <header className="chat-head">
            <span className="chat-avatar"><i className="fa fa-snowflake" aria-hidden="true" /></span>
            <div className="chat-head-text">
              <h2 id="chat-title">Green Cold Assistant</h2>
            </div>
            <button className="chat-icon-btn" type="button" onClick={minimize} aria-label="Minimise chat">
              <i className="fa fa-minus" />
            </button>
          </header>

          <div className="chat-body" ref={listRef} aria-live="polite">
            <div className="chat-msg is-assistant">
              <div className="chat-bubble">{WELCOME}</div>
            </div>
            {messages.length === 0 && (
              <div className="chat-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>{s}</button>
                ))}
              </div>
            )}
            {messages.map((m) => (
              <div key={m.id} className={`chat-msg is-${m.role}`}>
                <div className="chat-bubble">
                  <RichText text={m.text} onNavigate={() => setMode("minimized")} />
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat-msg is-assistant">
                <div className="chat-bubble chat-typing" aria-label="Assistant is typing"><i /><i /><i /></div>
              </div>
            )}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="chat-input-row">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                placeholder="Ask about services or projects…"
                aria-label="Message"
                maxLength={1000}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
              />
              <button className="chat-send" type="submit" aria-label="Send" disabled={busy || !input.trim()}>
                <i className="fa fa-paper-plane" />
              </button>
            </div>
            <p className="chat-note">Demo AI, not connected to a real LLM.</p>
          </form>
        </section>
      )}

      {mode === "minimized" && (
        <button className="chat-fab" type="button" onClick={() => setMode("docked")} aria-label="Open chat assistant">
          <i className="fa fa-comment-dots" aria-hidden="true" />
          <span className="chat-fab-label">Ask us</span>
        </button>
      )}
    </>
  );
}

/** Renders the reply format: paragraphs, "- " bullets, **bold** and [text](url) links. No raw HTML. */
function RichText({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const inline = (line: string, key: string) =>
    line.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        return href.startsWith("/") ? (
          <Link key={`${key}-${i}`} href={href} onClick={onNavigate}>{label}</Link>
        ) : (
          <a key={`${key}-${i}`} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        );
      }
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (bold) return <strong key={`${key}-${i}`}>{bold[1]}</strong>;
      return part;
    });

  return (
    <>
      {text.split(/\n{2,}/).map((block, b) => {
        const lines = block.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return <ul key={b}>{lines.map((l, i) => <li key={i}>{inline(l.slice(2), `${b}-${i}`)}</li>)}</ul>;
        }
        return <p key={b}>{lines.map((l, i) => <span key={i}>{i > 0 && <br />}{inline(l, `${b}-${i}`)}</span>)}</p>;
      })}
    </>
  );
}
