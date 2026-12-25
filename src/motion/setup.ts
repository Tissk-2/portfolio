import { gsap } from "gsap";
import {
  ease,
  isTouch,
  onPage,
  onScroll,
  prefersReducedMotion,
  setLoaderExit,
  setLoaderFormat,
  setTransition,
} from "@/engine";
import { startBroadcast } from "./broadcast";
import { startIdle } from "./idle";

function registerButtonFills() {
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const offs: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>("[data-fill]").forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>(".btn__fill");
      if (!fill) return;
      let closed = true;
      const side = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        return e.clientX - r.left < r.width / 2 ? "left center" : "right center";
      };
      const open = (origin: string) => {
        if (closed) {
          gsap.set(fill, { transformOrigin: origin, scaleX: 0, opacity: 1 });
        } else {
          gsap.set(fill, { opacity: 1 });
        }
        closed = false;
        btn.classList.add("is-filled");
        gsap.to(fill, {
          scaleX: 1,
          duration: 0.42,
          ease: ease.soft,
          overwrite: true,
        });
      };
      const close = (origin: string, viaLeave = false) => {
        if (viaLeave && btn.matches(":focus-visible")) return;
        btn.classList.remove("is-filled");
        gsap.set(fill, { transformOrigin: origin });
        gsap.to(fill, {
          scaleX: 0,
          duration: 0.36,
          ease: ease.soft,
          overwrite: true,
          onComplete: () => {
            gsap.set(fill, { opacity: 0 });
            closed = true;
          },
        });
      };
      const enter = (e: PointerEvent) => open(side(e));
      const leave = (e: PointerEvent) => close(side(e), true);
      const focus = () => btn.matches(":focus-visible") && open("left center");
      const blur = () => close("right center", false);
      btn.addEventListener("pointerenter", enter);
      btn.addEventListener("pointerleave", leave);
      btn.addEventListener("focus", focus);
      btn.addEventListener("blur", blur);
      offs.push(() => {
        btn.removeEventListener("pointerenter", enter);
        btn.removeEventListener("pointerleave", leave);
        btn.removeEventListener("focus", focus);
        btn.removeEventListener("blur", blur);
      });
    });
    return () => offs.forEach((f) => f());
  });
}

function registerArchivePreview() {
  onPage(() => {
    const list = document.querySelector<HTMLElement>("[data-archive-index]");
    const box = document.querySelector<HTMLElement>(".archive-preview");
    if (!list || !box || isTouch() || prefersReducedMotion()) return;
    const img = box.querySelector<HTMLImageElement>("img");
    if (!img) return;
    const x = gsap.quickTo(box, "x", { duration: 0.42, ease: "power3.out" });
    const y = gsap.quickTo(box, "y", { duration: 0.42, ease: "power3.out" });
    const rot = gsap.quickTo(box, "rotate", { duration: 0.55, ease: "power3.out" });
    let lastX = 0;
    let px = 0;
    let py = 0;
    let active = false;
    let activeRow: HTMLElement | null = null;

    const computeCoords = (row: HTMLElement, pointerX: number | null, pointerY: number | null) => {
      const boxW = box.offsetWidth || Math.min(window.innerWidth * 0.24, 340);
      const boxH = box.offsetHeight || boxW * 0.625;
      const rowRect = row.getBoundingClientRect();
      const titleEl = row.querySelector<HTMLElement>(".archive-row__link") ?? row.querySelector<HTMLElement>(".archive-row__title");
      const mainEl = row.querySelector<HTMLElement>(".archive-row__main");
      const titleRight = titleEl ? titleEl.getBoundingClientRect().right : rowRect.left + 260;
      const mainRight = mainEl ? mainEl.getBoundingClientRect().right : titleRight;
      const pad = 28;
      // Always clear the row wordmark completely; on wider screens prefer the open lane past the description too.
      const minClearTitle = titleRight + 48;
      const maxX = Math.max(minClearTitle, window.innerWidth - boxW - pad);
      const preferredBase =
        window.innerWidth >= 1220 && mainRight + 32 <= maxX
          ? mainRight + 32
          : minClearTitle;
      const desiredX =
        pointerX !== null
          ? pointerX > preferredBase
            ? pointerX - boxW * 0.55
            : preferredBase + (pointerX - rowRect.left) * 0.08
          : preferredBase + 24;
      const targetX = gsap.utils.clamp(minClearTitle, maxX, desiredX);

      const headerEl = document.querySelector<HTMLElement>(".site-header");
      const minY = (headerEl ? headerEl.getBoundingClientRect().bottom : 66) + 16;
      const maxY = Math.max(minY, window.innerHeight - boxH - 16);
      const rowCenterY = rowRect.top + rowRect.height * 0.5 - boxH * 0.5;
      const driftY =
        pointerY !== null
          ? gsap.utils.clamp(-14, 14, (pointerY - (rowRect.top + rowRect.height * 0.5)) * 0.25)
          : 0;
      const targetY = gsap.utils.clamp(minY, maxY, rowCenterY + driftY);
      return { targetX, targetY };
    };

    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!active || !activeRow) return;
      const { targetX, targetY } = computeCoords(activeRow, px, py);
      x(targetX);
      y(targetY);
      rot(gsap.utils.clamp(-4, 4, (px - lastX) * 0.22));
      lastX = px;
    };

    const show = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const src = target.dataset.preview;
      const alt = target.dataset.previewAlt || "";
      if (!src) return;
      if (img.getAttribute("src") !== src) img.src = src;
      img.alt = alt;
      const wasActive = active;
      active = true;
      activeRow = target;
      const isFocus = e.type === "focusin";
      const { targetX, targetY } = computeCoords(
        target,
        isFocus ? null : px || null,
        isFocus ? null : py || null,
      );
      if (!wasActive) {
        gsap.set(box, { x: targetX, y: targetY, rotate: 0 });
      } else {
        x(targetX);
        y(targetY);
      }
      gsap.to(box, { autoAlpha: 1, scale: 1, duration: 0.34, ease: ease.out, overwrite: "auto" });
    };

    const hide = () => {
      active = false;
      activeRow = null;
      gsap.to(box, { autoAlpha: 0, scale: 0.94, rotate: 0, duration: 0.26, ease: ease.soft, overwrite: "auto" });
    };

    const rows = list.querySelectorAll<HTMLElement>("[data-preview]");
    rows.forEach((row) => {
      row.addEventListener("pointerenter", show);
      row.addEventListener("focusin", show);
    });
    const onFocusOut = (e: FocusEvent) => {
      if (!list.contains(e.relatedTarget as Node | null)) hide();
    };
    list.addEventListener("pointerleave", hide);
    list.addEventListener("focusout", onFocusOut);
    window.addEventListener("pointermove", move, { passive: true });
    const offScroll = onScroll(() => {
      if (!active || !activeRow) return;
      const hit = px || py ? document.elementFromPoint(px, py) : null;
      if (hit && !list.contains(hit) && !list.contains(document.activeElement)) {
        hide();
        return;
      }
      const { targetX, targetY } = computeCoords(activeRow, px || null, py || null);
      x(targetX);
      y(targetY);
    });

    return () => {
      rows.forEach((row) => {
        row.removeEventListener("pointerenter", show);
        row.removeEventListener("focusin", show);
      });
      list.removeEventListener("pointerleave", hide);
      list.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("pointermove", move);
      offScroll();
    };
  });
}

let motionReady = false;

export function setupMotion() {
  if (motionReady) return;
  motionReady = true;

  // Loader countdown styled like a studio sync slate (00 to 100%).
  setLoaderFormat((p) => `${String(Math.round(p)).padStart(3, "0")}%`);

  // Dual broadcast shutter exit revealing the hero already composed underneath.
  setLoaderExit((root) => {
    const top = root.querySelector(".loader__shutter--top");
    const bottom = root.querySelector(".loader__shutter--bottom");
    const hud = root.querySelectorAll("[data-loader-out]");
    return gsap
      .timeline()
      .to(hud, {
        yPercent: -105,
        autoAlpha: 0,
        duration: 0.2,
        ease: ease.inOut,
        stagger: 0.02,
      })
      .to(
        top,
        { yPercent: -100, duration: 0.38, ease: ease.inOut },
        "-=0.1",
      )
      .to(
        bottom,
        { yPercent: 100, duration: 0.38, ease: ease.inOut },
        "<",
      );
  });

  // Broadcast horizontal shutter transition between pages.
  setTransition({
    leave: (c) =>
      gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(
          c.querySelector(".curtain__panel"),
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: ease.inOut },
        )
        .fromTo(
          c.querySelector(".curtain__label"),
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.28, ease: ease.out },
          "-=0.22",
        ),
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector(".curtain__label"), {
          autoAlpha: 0,
          y: -14,
          duration: 0.22,
          ease: ease.soft,
        })
        .to(
          c.querySelector(".curtain__panel"),
          { clipPath: "inset(0% 0% 0% 100%)", duration: 0.58, ease: ease.inOut },
          "-=0.1",
        )
        .set(c, { autoAlpha: 0 }),
  });

  startIdle();
  startBroadcast();
  registerButtonFills();
  registerArchivePreview();
}
