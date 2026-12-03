"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { getDummyReply, SUGGESTIONS, WELCOME } from "@/lib/dummyAgent";
import { PANEL_EVENT } from "./PrequalWidget";

/** Dispatch this window event to open the chat (used by the first-visit intro). */
export const OPEN_CHAT_EVENT = "gc:open-chat";

// Greenie, the assistant's mascot (public/img/greenie.webp)
const GREENIE = "/img/greenie.webp";

// "docked": the chat panel above the round button. "minimized": only the round button shows.
// The chat never opens by itself; the first-visit intro (IntroTour) points visitors to it.
type Mode = "hidden" | "docked" | "minimized";
type Message = { id: number; role: "user" | "assistant"; text: string };

const HISTORY_KEY = "gc-chat-history";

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

  // Start minimised, with any conversation from earlier in this browser tab restored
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
    setMode("minimized");
    const onOpen = () => setMode("docked");
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    store.set(HISTORY_KEY, JSON.stringify(messages), true);
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const open = mode === "docked";

  // Only one floating panel at a time: opening the chat closes the Pre-Qual Pack panel and vice versa
  useEffect(() => {
    if (open) window.dispatchEvent(new CustomEvent(PANEL_EVENT, { detail: "chat" }));
  }, [open]);
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "chat") setMode((m) => (m === "docked" ? "minimized" : m));
    };
    window.addEventListener(PANEL_EVENT, onOther);
    return () => window.removeEventListener(PANEL_EVENT, onOther);
  }, []);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const minimize = useCallback(() => setMode("minimized"), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && minimize();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, minimize]);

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

      {open && (
        <section
          className={`chat-window is-${mode}`}
          role="dialog"
          aria-labelledby="chat-title"
        >
          <header className="chat-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className="chat-avatar"><img src={GREENIE} alt="" aria-hidden="true" /></span>
            <div className="chat-head-text">
              <h2 id="chat-title">Greenie</h2>
            </div>
            <button className="chat-icon-btn" type="button" onClick={minimize} aria-label="Minimise chat">
              <i className="fa fa-minus" />
            </button>
          </header>

          <div className="chat-body" ref={listRef} aria-live="polite">
            <div className="chat-msg is-assistant">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="chat-msg-avatar" src={GREENIE} alt="" aria-hidden="true" />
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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {m.role === "assistant" && <img className="chat-msg-avatar" src={GREENIE} alt="" aria-hidden="true" />}
                <div className="chat-bubble">
                  <RichText text={m.text} onNavigate={() => setMode("minimized")} />
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat-msg is-assistant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="chat-msg-avatar" src={GREENIE} alt="" aria-hidden="true" />
                <div className="chat-bubble chat-typing" aria-label="Greenie is typing"><i /><i /><i /></div>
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
          <span className="chat-fab-label">Ask Greenie</span>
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
