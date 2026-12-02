"use client";

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Page-wide scroll reveal: anything marked `data-reveal` fades up
 * once as it enters the viewport. Rendered last so section-level
 * ScrollTriggers already exist.
 */
export function GsapEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 24 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.08, overwrite: true }),
      });
    });
    ScrollTrigger.refresh();
  });

  return null;
}
