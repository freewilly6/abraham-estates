"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades content in when it scrolls into view.
 * variant="up"    — slides up while fading in (default)
 * variant="zoom"  — zooms out while fading in (for images)
 * variant="group" — the container itself doesn't animate; instead it
 *                   triggers child elements with .slide-left / .slide-right
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "zoom" | "group";
}) {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${
        variant === "zoom" ? "reveal-zoom" : variant === "group" ? "" : "reveal"
      } ${visible ? "reveal-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
