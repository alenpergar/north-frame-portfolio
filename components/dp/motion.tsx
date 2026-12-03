"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

/**
 * The three approved motions: Pull (a roller reveals the two mounted prints),
 * Scribe (the process line, which only advances) and Press (package sheets set
 * down). The markup's resting state is the finished state, so reduced motion
 * and failures need nothing.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const still = () => {
      root.classList.remove("press");
      window.clearTimeout((window as { __press?: number }).__press);
    };
    gsap.registerPlugin(ScrollTrigger, CustomEase);
    CustomEase.create("pull", "M0,0 C0.30,0 0.34,0.20 0.48,0.48 0.64,0.80 0.74,1 1,1");
    CustomEase.create("contact", "M0,0 C0.45,0 0.85,0.5 1,1");

    const mm = gsap.matchMedia();
    mm.add({ ok: "(prefers-reduced-motion: no-preference)", small: "(max-width: 700px)" }, (ctx) => {
      if (!ctx.conditions?.ok) return still();
      const small = !!ctx.conditions.small;
      const cleared: HTMLElement[] = [];
      root.classList.add("press");

      // 1 PULL
      gsap.utils.toArray<HTMLElement>(".dp .sheet").forEach((sheet, i) => {
        const plate = sheet.querySelector<HTMLElement>(".plate")!;
        const roller = sheet.querySelector<HTMLElement>(".roller")!;
        cleared.push(plate, roller);
        const p = { v: i ? 0 : 0.045 };
        const draw = () => {
          const rw = roller.offsetWidth;
          const x = p.v * (sheet.clientWidth + rw);
          roller.style.transform = `translateX(${x - rw}px)`;
          const cut = Math.max(-6, plate.offsetWidth - (x - rw * 0.35 - plate.offsetLeft));
          plate.style.clipPath = `inset(-6px ${cut}px -6px -6px)`;
        };
        const tl = gsap.timeline({
          paused: true,
          onStart: () => window.clearTimeout((window as { __press?: number }).__press),
          onComplete: () => {
            plate.style.clipPath = "none";
            roller.style.opacity = "0";
          },
        });
        tl.set(roller, { opacity: 1 }, 0)
          .fromTo(p, { v: p.v }, { v: 1, duration: small ? 1.15 : 1.45, ease: "pull", onUpdate: draw }, 0)
          .fromTo(
            plate,
            { boxShadow: "inset 3px 3px 7px rgba(59,51,34,.46), inset -2px -2px 3px rgba(255,251,240,.9), 0px 1px 0px rgba(255,251,240,.6)" },
            { boxShadow: "inset 1.5px 1.5px 3px rgba(59,51,34,.30), inset -1.5px -1.5px 2px rgba(255,251,240,.8), 0px 1px 0px rgba(255,251,240,.6)", duration: 0.9, ease: "power2.out" },
            "-=.35",
          )
          .to(roller, { opacity: 0, duration: 0.25, ease: "none" }, "-=1.05");
        draw();
        if (i === 0) {
          const img = plate.querySelector("img")!;
          img.decode().catch(() => {}).then(() => tl.restart());
        } else {
          ScrollTrigger.create({ trigger: sheet, start: "top 68%", once: true, onEnter: () => void tl.play() });
        }
      });

      // 2 SCRIBE
      const line = document.querySelector<HTMLElement>(".dp .scribe i");
      const steps = gsap.utils.toArray<HTMLElement>(".dp .steps li");
      if (line) {
        const ink = { v: 0 };
        let deepest = 0;
        const scratch = () => {
          gsap.set(line, small ? { scaleX: 1, scaleY: ink.v } : { scaleY: 1, scaleX: ink.v });
          steps.forEach((li) => {
            const box = li.parentElement!;
            const at = small ? li.offsetTop / box.offsetHeight : li.offsetLeft / box.offsetWidth;
            li.style.setProperty("--tick", String(gsap.utils.clamp(0, 1, (ink.v - at) / 0.05)));
          });
        };
        const run = gsap.quickTo(ink, "v", { duration: 0.7, ease: "power3.out", onUpdate: scratch });
        const advance = (self: ScrollTrigger) => {
          if (self.progress > deepest) {
            deepest = self.progress;
            run(deepest);
          }
        };
        scratch();
        ScrollTrigger.create({ trigger: ".dp .process", start: "top 82%", end: small ? "bottom 60%" : "top 38%", onUpdate: advance, onRefresh: advance });
      }

      // 3 PRESS
      const cards = gsap.utils.toArray<HTMLElement>(".dp .plans article");
      const presses = cards.map((card) => {
        const sheets = card.querySelectorAll(".sheets i");
        gsap.set(sheets, { x: -1.5, y: -3, boxShadow: "2px 4px 4px rgba(27,28,30,.22)" });
        return gsap.to(sheets, { x: 0, y: 0, boxShadow: "0px 0px 0px rgba(27,28,30,0)", duration: 0.34, ease: "contact", stagger: sheets.length > 5 ? 0.055 : 0.085, paused: true });
      });
      if (cards.length) {
        ScrollTrigger.create({
          trigger: ".dp .plans .sheets",
          start: "top 76%",
          once: true,
          onEnter: () => presses.forEach((t, i) => (small && i ? null : gsap.delayedCall(i * 0.28, () => void t.play()))),
        });
        if (small) {
          cards.forEach((card, i) => {
            if (i) ScrollTrigger.create({ trigger: card, start: "top 76%", once: true, onEnter: () => void presses[i]?.play() });
          });
        }
      }

      return () => {
        still();
        cleared.forEach((el) => el.removeAttribute("style"));
      };
    });

    // Opening a package list or an answer moves everything below it.
    const refresh = () => ScrollTrigger.refresh();
    document.addEventListener("toggle", refresh, true);
    return () => {
      document.removeEventListener("toggle", refresh, true);
      mm.revert();
      still();
    };
  }, []);

  return null;
}
