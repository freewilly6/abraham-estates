"use client";

import { createElement, useEffect, useRef, useState } from "react";

/**
 * Reveals a heading word by word as it scrolls into view.
 */
export default function WordReveal({
  text,
  className = "",
  as = "span",
  stagger = 60,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  stagger?: number;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref = useRef<any>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return createElement(
    as,
    { ref, className: `${visible ? "wr-visible" : ""} ${className}` },
    words.map((word, i) => (
      <span key={i}>
        <span className="wr-mask">
          <span
            className="wr-word"
            style={{ transitionDelay: `${i * stagger}ms` }}
          >
            {word}
          </span>
        </span>
        {i < words.length - 1 ? " " : ""}
      </span>
    ))
  );
}
