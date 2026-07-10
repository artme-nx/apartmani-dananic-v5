"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll reveal, JS-driven only. Content has no CSS opacity:0 default —
 * gsap.from() supplies the "from" state at tween-creation time, so anything
 * that never scrolls into view (or renders before JS boots) stays visible.
 */
export function RevealInit() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 30,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;
        gsap.from(items, {
          autoAlpha: 0,
          y: 26,
          duration: 0.8,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      const sun = document.querySelector<HTMLElement>("[data-hero-sun]");
      if (sun) {
        gsap.to(sun, {
          rotate: 360,
          duration: 60,
          ease: "none",
          repeat: -1,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
