"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { OPEN_CHAT_EVENT } from "./ChatWidget";
import { OPEN_PREQUAL_EVENT } from "./PrequalWidget";
import { IMG } from "@/lib/site";

// First visit only: one welcome card over a darkened, blurred page. Each point is a button that
// does what it describes: Services opens the page, Credentials downloads the Pre-Qual Pack, the AI
// assistant opens the chat. The chat button is highlighted by default; hovering Credentials
// moves the highlight to the Pre-Qual button. Seen once per browser.
const SEEN_KEY = "gc-intro-seen";
const START_DELAY_MS = 900;
type Highlight = "none" | "pq" | "chat";

function seen() {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true; // storage blocked: don't show the intro on every page view
  }
}

export default function IntroTour() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState<Highlight>("chat");
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (seen()) return;
    const t = setTimeout(() => setOpen(true), START_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const finish = useCallback(() => {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
    setHighlight("none");
    setOpen(false);
  }, []);

  // While open: lock page scroll, Escape closes. Focus goes to the card itself, so no choice
  // starts out looking hovered
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cardRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, finish]);

  // Lift the round button that matches the hovered choice above the dark layer (chat by default)
  useEffect(() => {
    document.body.classList.toggle("tour-hl-pq", open && highlight === "pq");
    document.body.classList.toggle("tour-hl-chat", open && highlight === "chat");
    return () => document.body.classList.remove("tour-hl-pq", "tour-hl-chat");
  }, [open, highlight]);

  if (!open) return null;

  const choices = [
    {
      key: "services",
      icon: "fa fa-cogs",
      title: "Services",
      text: "Every system we design and build, on one page",
      hl: "chat" as Highlight,
      run: () => router.push("/services/"),
    },
    {
      key: "credentials",
      icon: "bi bi-award",
      title: "Credentials",
      text: "Download our Pre-Qual Pack: certificates and completed projects",
      hl: "pq" as Highlight,
      run: () => window.dispatchEvent(new Event(OPEN_PREQUAL_EVENT)),
    },
    {
      key: "chat",
      icon: "fa fa-comment-dots",
      title: "Ask Greenie",
      text: "Our AI assistant answers questions about services, sectors and projects",
      hl: "chat" as Highlight,
      run: () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT)),
    },
  ];

  return (
    <div className="tour-overlay">
      <section ref={cardRef} tabIndex={-1} className="tour-welcome" role="dialog" aria-modal="true" aria-labelledby="tour-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="tour-logo" src={`${IMG}/logo/transparan.png`} alt="PT Green Cold" />
        <p className="tour-eyebrow">Innovation Builds Future</p>
        <h2 id="tour-title">Welcome to PT. Green Cold</h2>
        <p>We design, build and commission engineering solutions for your business needs.</p>
        <div className="tour-points">
          {choices.map((c) => (
            <button
              key={c.key}
              type="button"
              className={c.key === "chat" ? "is-ai" : undefined}
              onClick={() => {
                finish();
                c.run();
              }}
              onMouseEnter={() => setHighlight(c.hl)}
              onMouseLeave={() => setHighlight("chat")}
              onFocus={() => setHighlight(c.hl)}
              onBlur={() => setHighlight("chat")}
            >
              <i className={c.icon} aria-hidden="true" />
              <span>
                <strong>{c.title}</strong>
                <small>{c.text}</small>
              </span>
              <i className="fa fa-arrow-right tour-go" aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className="tour-skip" onClick={finish}>Just browse the site</button>
      </section>
    </div>
  );
}
