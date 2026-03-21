'use client';
import { useEffect, useRef } from 'react';
import { Calculator } from '@/components/calculator';
import { About } from '@/components/about';
import { FaqContacts } from '@/components/faq-contacts';
import { SiteFooter } from '@/components/footer';

const CONVOY_DURATION = 2938;
const SNAP_DURATION   = 1100; // скорость перехода между секциями (мс)

const SECTIONS = [
  '.calculator-section',
  '.about-section',
  '.faq-section',
  '.site-footer',
];

const CONVOY_VEHICLES = [
  { speed: 1.1, startPos: -100 },   // plane (right)
  { speed: 0.8, startPos: 120 },    // track (flip/left)
  { speed: 1.2, startPos: -120 },   // train (right)
  { speed: 0.75, startPos: 110 },   // tanker (flip/left)
];

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export default function HomePage() {
  const screenRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 768px)').matches;

    // ── Convoy animation state ──────────────────────────
    let progress   = 0;
    let animating  = false;
    let rafId      = 0;
    let startTime: number | null = null;
    let fromProgress = 0;
    let toProgress   = 0;

    const vehicles = Array.from(screenRef.current?.querySelectorAll<HTMLElement>('.convoy-vehicle') ?? []);
    const heroBig = screenRef.current?.querySelector<HTMLElement>('.title-hero');
    const heroSmall = screenRef.current?.querySelector<HTMLElement>('.title-final');

    const render = (p: number) => {
      vehicles.forEach((v, idx) => {
        const isFlip = v.classList.contains('convoy-vehicle--flip');
        const config = CONVOY_VEHICLES[idx];
        const distance = 270 * config.speed;
        v.style.left = (isFlip
          ? config.startPos - distance * p
          : config.startPos + distance * p
        ) + 'vw';
      });
      heroBig?.classList.toggle('hidden', p > 0.14);
      heroSmall?.classList.toggle('visible', p >= 0.85);
    };

    render(0);

    // ── Convoy animation loop ───────────────────────────
    const convoStep = (ts: number) => {
      if (startTime === null) startTime = ts;
      const t = Math.min(1, (ts - startTime) / CONVOY_DURATION);
      progress = fromProgress + (toProgress - fromProgress) * easeInOut(t);
      render(progress);
      if (t < 1) {
        rafId = requestAnimationFrame(convoStep);
      } else {
        progress = toProgress;
        animating = false;
        if (!mobile) {
          if (toProgress === 1) setTimeout(snapToCalc, 300);
          if (toProgress === 0) setTimeout(snapToTop, 100);
        }
      }
    };

    const trigger = (target: number) => {
      if (animating && toProgress === target) return;
      cancelAnimationFrame(rafId);
      fromProgress = progress;
      toProgress   = target;
      startTime    = null;
      animating    = true;
      rafId = requestAnimationFrame(convoStep);
    };

    // ── Section snap (только десктоп) ───────────────────
    let snapRafId = 0;
    let snapping  = false;

    const getSections = () =>
      SECTIONS.map(s => document.querySelector<HTMLElement>(s))
              .filter((s): s is HTMLElement => !!s);

    const currentIdx = (sections: HTMLElement[]) => {
      const mid = window.scrollY + window.innerHeight * 0.4;
      let idx = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= mid) idx = i;
      }
      return idx;
    };

    const scrollTo = (targetY: number, onDone?: () => void) => {
      cancelAnimationFrame(snapRafId);
      snapping = true;
      const startY = window.scrollY;
      let t0: number | null = null;
      const step = (ts: number) => {
        if (t0 === null) t0 = ts;
        const t = Math.min(1, (ts - t0) / SNAP_DURATION);
        window.scrollTo(0, startY + (targetY - startY) * easeOutExpo(t));
        if (t < 1) {
          snapRafId = requestAnimationFrame(step);
        } else {
          snapping = false;
          onDone?.();
        }
      };
      snapRafId = requestAnimationFrame(step);
    };

    const atTop = () => window.scrollY < window.innerHeight * 0.5;
    const snapToCalc = () => {
      const calc = document.querySelector<HTMLElement>('.calculator-section');
      if (calc) scrollTo(calc.offsetTop);
    };
    const snapToTop = () => scrollTo(0);

    if (mobile) {
      // На мобильном: авто-проигрываем конвой, скролл обычный
      setTimeout(() => trigger(1), 400);
      return () => {
        cancelAnimationFrame(rafId);
      };
    }

    // ── Wheel ────────────────────────────────────────────
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (atTop()) {
        if (e.deltaY > 0 && progress >= 1) { snapToCalc(); return; }
        if (e.deltaY > 0 && progress < 1)  { trigger(1); return; }
        if (e.deltaY < 0 && progress > 0)    trigger(0);
        return;
      }
      if (snapping) return;
      const sections = getSections();
      const idx = currentIdx(sections);
      if (e.deltaY > 0 && idx < sections.length - 1) scrollTo(sections[idx + 1].offsetTop);
      else if (e.deltaY < 0 && idx > 0)               scrollTo(sections[idx - 1].offsetTop);
      else if (e.deltaY < 0 && idx === 0)              scrollTo(0);
    };

    // ── Touch ────────────────────────────────────────────
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY; };
    const onTouchMove  = (e: TouchEvent) => {
      e.preventDefault();
      if (snapping) return;
      const dy = touchY - e.touches[0].clientY;
      touchY = e.touches[0].clientY;
      if (atTop()) {
        if (dy > 10 && progress >= 1) { snapToCalc(); return; }
        if (dy > 10 && progress < 1)  { trigger(1); return; }
        if (dy < -10 && progress > 0)   trigger(0);
        return;
      }
      if (Math.abs(dy) < 20) return;
      const sections = getSections();
      const idx = currentIdx(sections);
      if (dy > 0 && idx < sections.length - 1) scrollTo(sections[idx + 1].offsetTop);
      else if (dy < 0 && idx > 0)              scrollTo(sections[idx - 1].offsetTop);
      else if (dy < 0 && idx === 0)            scrollTo(0);
    };

    // ── Keyboard ─────────────────────────────────────────
    const onKeyDown = (e: KeyboardEvent) => {
      const down = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ';
      const up   = e.key === 'ArrowUp'   || e.key === 'PageUp';
      if (!down && !up) return;
      e.preventDefault();
      if (snapping) return;
      if (atTop()) {
        if (down && progress >= 1) { snapToCalc(); return; }
        if (down && progress < 1)  { trigger(1); return; }
        if (up && progress > 0)      trigger(0);
        return;
      }
      const sections = getSections();
      const idx = currentIdx(sections);
      if (down && idx < sections.length - 1) scrollTo(sections[idx + 1].offsetTop);
      else if (up && idx > 0)                scrollTo(sections[idx - 1].offsetTop);
      else if (up && idx === 0)              scrollTo(0);
    };

    window.addEventListener('wheel',      onWheel,      { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true  });
    window.addEventListener('touchmove',  onTouchMove,  { passive: false });
    window.addEventListener('keydown',    onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(snapRafId);
      window.removeEventListener('wheel',      onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove',  onTouchMove);
      window.removeEventListener('keydown',    onKeyDown);
    };
  }, []);

  return (
    <>
    <main ref={screenRef} className="convoy-screen">

      {/* Полосы */}
      <div className="convoy-lane">
        <img src="/media/plane.svg"  className="convoy-vehicle convoy-vehicle--right" alt="" />
      </div>
      <div className="convoy-lane">
        <img src="/media/track.svg"  className="convoy-vehicle convoy-vehicle--flip"  alt="" />
      </div>
      <div className="convoy-lane">
        <img src="/media/train.svg"  className="convoy-vehicle convoy-vehicle--right" alt="" />
      </div>
      <div className="convoy-lane">
        <img src="/media/tanker.svg" className="convoy-vehicle convoy-vehicle--flip"  alt="" />
      </div>

      {/* Большой заголовок */}
      <div className="title-hero" aria-hidden="false">
        <span className="title-china">China</span>
        <span className="title-express">Express</span>
      </div>

      {/* Маленький заголовок + слоган */}
      <div className="title-final" aria-hidden="true">
        <div className="title-final-name">
          <span className="title-china">China</span>
          <span className="title-express">Express</span>
        </div>
        <p className="title-tagline">Россия и Беларусь · быстро · дёшево</p>
      </div>

    </main>

    <Calculator />
    <About />
    <FaqContacts />
    <SiteFooter />
    </>
  );
}
