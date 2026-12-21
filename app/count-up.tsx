"use client";
import { useEffect, useRef, useState } from "react";

// Counts every number inside `value` up from 0 when it scrolls into view.
// "PKR 5.75M + US$1,375" keeps its text, decimals and commas; only the digits move.
// The server renders the final value (SEO, no-JS), and a hidden copy holds the width so nothing jumps.
const NUM = /\d[\d,]*(?:\.\d+)?/g;

function render(value: string, p: number) {
  return value.replace(NUM, (m) => {
    const dec = m.split(".")[1]?.length ?? 0;
    const n = parseFloat(m.replace(/,/g, "")) * p;
    return n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  });
}

export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return; // already on screen at load: show final value
    setText(render(value, 0));
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        const p = 1 - Math.pow(1 - k, 3); // ease-out
        setText(k < 1 ? render(value, p) : value);
        if (k < 1) timer = window.setTimeout(() => tick(performance.now()), 16);
      };
      tick(t0);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [value, duration]);

  return (
    <span ref={ref} className="count-up" aria-label={value}>
      <span aria-hidden="true" className="count-up-ghost">{value}</span>
      <span aria-hidden="true" className="count-up-live">{text}</span>
    </span>
  );
}
