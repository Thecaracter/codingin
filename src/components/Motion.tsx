"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {}, document.body);

    mm.add(
      {
        isDesktop: "(min-width: 921px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions as {
          isDesktop: boolean;
          reduceMotion: boolean;
        };
        if (reduceMotion) return;

        /* ---------- hero entrance ---------- */
        const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
        hero
          .from("header", { y: -28, autoAlpha: 0, duration: 0.6 })
          .from(".hero .pill", { y: 18, autoAlpha: 0, duration: 0.5 }, "-=0.25")
          .from(
            ".hero h1 .line-inner",
            { yPercent: 115, duration: 0.72, stagger: 0.08, ease: "power4.out" },
            "-=0.2"
          )
          .from(".hero-sub", { y: 24, autoAlpha: 0, duration: 0.6 }, "-=0.45")
          .from(
            ".hero-cta .btn",
            { y: 20, autoAlpha: 0, duration: 0.5, stagger: 0.09 },
            "-=0.35"
          )
          .from(".hero-note", { y: 14, autoAlpha: 0, duration: 0.5 }, "-=0.3")
          .fromTo(
            ".app",
            { y: 56, autoAlpha: 0, rotation: 1.5, scale: 0.97 },
            { y: 0, autoAlpha: 1, rotation: -1, scale: 1, duration: 0.85, ease: "expo.out" },
            "-=0.85"
          )
          .from(
            ".float-chip",
            { scale: 0.6, autoAlpha: 0, duration: 0.55, stagger: 0.16, ease: "back.out(2.2)" },
            "-=0.45"
          )
          .from(".industries", { autoAlpha: 0, duration: 0.7 }, "-=0.3")
          .from(
            ".proof div",
            { y: 26, autoAlpha: 0, duration: 0.55, stagger: 0.09 },
            "-=0.45"
          );

        /* dashboard gentle float + mouse tilt (desktop) */
        gsap.to(".app", {
          y: -9,
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.6,
        });
        gsap.to(".float-chip", {
          y: -7,
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.5,
          delay: 1.8,
        });

        if (isDesktop) {
          const app = document.querySelector<HTMLElement>(".app");
          if (app) {
            const rx = gsap.quickTo(app, "rotationX", { duration: 0.6, ease: "power3.out" });
            const ry = gsap.quickTo(app, "rotationY", { duration: 0.6, ease: "power3.out" });
            gsap.set(app, { transformPerspective: 1100 });
            const onMove = (e: MouseEvent) => {
              const r = app.getBoundingClientRect();
              const px = (e.clientX - r.left) / r.width - 0.5;
              const py = (e.clientY - r.top) / r.height - 0.5;
              ry(px * 7);
              rx(py * -7);
            };
            const onLeave = () => {
              rx(0);
              ry(0);
            };
            app.addEventListener("mousemove", onMove);
            app.addEventListener("mouseleave", onLeave);
            context.add(() => {
              app.removeEventListener("mousemove", onMove);
              app.removeEventListener("mouseleave", onLeave);
            });
          }
        }

        /* ---------- dashboard chat loop ---------- */
        const chat = gsap.timeline({ repeat: -1, repeatDelay: 2.6, delay: 1.4 });
        chat
          .fromTo(
            ".bubble:not(.me)",
            { y: 16, autoAlpha: 0, scale: 0.96 },
            { y: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" }
          )
          .fromTo(
            ".typing",
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.3 },
            "+=0.35"
          )
          .to(".typing i", {
            y: -4,
            duration: 0.28,
            stagger: 0.12,
            yoyo: true,
            repeat: 3,
            ease: "sine.inOut",
          })
          .to(".typing", { autoAlpha: 0, y: -6, duration: 0.25 })
          .fromTo(
            ".bubble.me",
            { y: 16, autoAlpha: 0, scale: 0.96 },
            { y: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" },
            "-=0.1"
          )
          .fromTo(
            ".app-toast",
            { y: -14, autoAlpha: 0, scale: 0.92 },
            { y: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(2)" },
            "+=0.5"
          )
          .to(".app-toast", { autoAlpha: 0, y: -10, duration: 0.4 }, "+=2.2");

        /* sidebar active item cycles */
        const sideItems = gsap.utils.toArray<HTMLElement>(".app-side p");
        if (sideItems.length > 1) {
          let idx = 0;
          const cycle = gsap.timeline({ repeat: -1, repeatDelay: 2.1, delay: 2.4 });
          cycle.call(() => {
            sideItems.forEach((el, i) => el.classList.toggle("on", i === idx));
            idx = (idx + 1) % sideItems.length;
          });
          cycle.to({}, { duration: 0.1 });
        }

        ScrollTrigger.create({
          trigger: ".hero",
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            const play = self.isActive;
            chat.paused(!play);
          },
        });

        /* sticky CTA mobile: muncul setelah hero lewat */
        ScrollTrigger.create({
          start: 520,
          end: "max",
          toggleClass: { targets: ".sticky-cta", className: "show" },
        });

        /* ---------- scroll progress ---------- */
        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        });

        /* ---------- reveal on scroll ---------- */
        const revealTargets = gsap.utils.toArray<HTMLElement>(
          [
            "section.block .eyebrow",
            "section.block h2",
            "section.block .lead",
            ".svc-card",
            ".case-card",
            ".proj-card",
            ".honest-card",
            ".fact-card",
            "blockquote",
            ".step-card",
            ".white-card",
            ".price-card",
            ".faq",
            ".lead-form",
            ".portfolio-head",
            ".repo-card", ".compare-card", ".demo-shot", ".tier-card", ".calc-head", ".calc-card", ".product-card",
            ".form-alt",
          ].join(",")
        );
        gsap.set(revealTargets, { y: 38, autoAlpha: 0 });
        ScrollTrigger.batch(revealTargets, {
          start: "top 88%",
          batchMax: 6,
          interval: 0.08,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              stagger: 0.07,
              ease: "power3.out",
              overwrite: true,
            }),
        });

        /* service numbers pop when their card arrives */
        gsap.utils.toArray<HTMLElement>(".svc-num").forEach((el) => {
          gsap.from(el, {
            scale: 0.5,
            rotation: -14,
            duration: 0.55,
            ease: "back.out(2.4)",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        /* steps progress line fills while scrolling through */
        gsap.fromTo(
          ".steps-progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".steps",
              start: "top 78%",
              end: "bottom 45%",
              scrub: 0.4,
            },
          }
        );
        gsap.from(".step-n", {
          scale: 0.4,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.14,
          ease: "back.out(2.2)",
          scrollTrigger: { trigger: ".steps", start: "top 80%", once: true },
        });

        /* pricing rows slide in */
        gsap.from("table.price tbody tr", {
          x: -28,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: ".price-card", start: "top 82%", once: true },
        });

        /* closing panel rises + wordmark settles */
        gsap.from(".closing", {
          y: 70,
          autoAlpha: 0,
          scale: 0.985,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ".closing", start: "top 88%", once: true },
        });
        gsap.from(".closing .wordmark", {
          y: 34,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".closing", start: "top 72%", once: true },
        });
        gsap.from(".contact-grid div", {
          y: 22,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: ".contact-grid", start: "top 88%", once: true },
        });

        /* dashboard parallax drift on scroll away */
        gsap.to(".app", {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        return () => {
          sideItems.forEach((el, i) => el.classList.toggle("on", i === 0));
        };
      }
    );

    return () => { mm.revert(); ctx.revert(); };
  }, []);

  return null;
}
