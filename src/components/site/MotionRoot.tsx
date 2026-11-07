"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveal for any element marked with data-reveal.
 * Server HTML stays fully visible: only elements below the fold are hidden,
 * and only after hydration, so content never depends on JavaScript.
 */
export default function MotionRoot() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (el: Element) => el.setAttribute("data-shown", "");
    // A clipped element has no visible area, so masked items are watched
    // through their parent instead.
    const targets = new Map<Element, Element[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          for (const el of targets.get(e.target) ?? []) show(el);
          targets.delete(e.target);
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    const els = document.querySelectorAll<HTMLElement>(
      "[data-reveal]:not([data-shown])",
    );
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
        show(el);
        continue;
      }
      el.setAttribute("data-pending", "");
      const watch =
        el.dataset.reveal === "mask" && el.parentElement
          ? el.parentElement
          : el;
      targets.set(watch, [...(targets.get(watch) ?? []), el]);
      io.observe(watch);
    }
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
