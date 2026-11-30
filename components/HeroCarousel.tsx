"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { IMG } from "@/lib/site";

// Two-slide hero, as on the live home page: full-width photo, dark overlay, text on the left,
// round prev/next buttons on the right.
const SLIDES = [
  {
    image: `${IMG}/20.JPG`,
    text: "PT. Green Cold was established in Xiamen in 1996 and in Indonesia in 2011. Over the decades, we have focused on manufacturing sandwich panels, insulated roofs, ducting, aluminium, activity houses and container houses.",
  },
  {
    image: `${IMG}/GOAL-ON-2.jpg`,
    text: "We have certified professionals and experienced technicians who handle the machinery used to manufacture our products, from our own factory in KIIC Karawang.",
  },
];
const INTERVAL_MS = 7000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  const go = (step: number) => setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Introduction"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.image}
          className={`hero-slide${i === index ? " is-active" : ""}`}
          style={{ ["--slide-img" as string]: `url('${s.image}')` }}
          aria-hidden={i !== index}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${SLIDES.length}`}
        >
          <div className="container">
            <div className="hero-copy">
              <h5>Manufacture Solution</h5>
              <h1>PT. Green Cold</h1>
              <p className="hero-tagline">Innovation Builds Future</p>
              <p className="hero-text">{s.text}</p>
              <div className="hero-actions">
                <Link className="btn btn-green btn-lg" href="/contact/" tabIndex={i === index ? 0 : -1}>Contact Us</Link>
                <Link className="btn btn-hero-outline btn-lg" href="/credentials/" tabIndex={i === index ? 0 : -1}>Our Credentials</Link>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="hero-nav">
        <button type="button" onClick={() => go(-1)} aria-label="Previous slide"><i className="bi bi-chevron-left" /></button>
        <button type="button" onClick={() => go(1)} aria-label="Next slide"><i className="bi bi-chevron-right" /></button>
      </div>
      <div className="hero-dots">
        {SLIDES.map((s, i) => (
          <button key={s.image} type="button" className={i === index ? "is-active" : ""} onClick={() => setIndex(i)} aria-label={`Go to slide ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}
