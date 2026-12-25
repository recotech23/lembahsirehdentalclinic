import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

let pluginRegistered = false;
let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let isPaused = false;

export function ensureGsapPlugins(): typeof gsap {
  if (typeof window !== 'undefined' && !pluginRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    pluginRegistered = true;
  }
  return gsap;
}

export function shouldUseSmoothScroll(): boolean {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopPointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
  return !reducedMotion && isDesktopPointer;
}

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  ensureGsapPlugins();

  const destroy = () => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    document.documentElement.classList.remove('lenis', 'lenis-smooth');
  };

  const sync = () => {
    if (shouldUseSmoothScroll()) {
      if (!lenisInstance) {
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.5,
        });

        lenis.on('scroll', ScrollTrigger.update);

        const raf = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        lenisInstance = lenis;
        tickerCallback = raf;

        if (isPaused) {
          lenis.stop();
        }
      }
    } else {
      destroy();
    }
  };

  sync();

  const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopMq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
  const onChange = () => {
    sync();
    ScrollTrigger.refresh();
  };

  reducedMq.addEventListener('change', onChange);
  desktopMq.addEventListener('change', onChange);

  return () => {
    reducedMq.removeEventListener('change', onChange);
    desktopMq.removeEventListener('change', onChange);
    destroy();
  };
}

export function setSmoothScrollPaused(paused: boolean): void {
  isPaused = paused;
  if (!lenisInstance) return;
  if (paused) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

export function scrollToPosition(
  target: number | HTMLElement,
  options?: { immediate?: boolean; offset?: number }
): void {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const immediate = Boolean(options?.immediate || reduced);
  const offset = options?.offset ?? 0;

  if (lenisInstance && !isPaused) {
    lenisInstance.scrollTo(target, {
      immediate,
      offset,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target + offset, behavior: immediate ? 'auto' : 'smooth' });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: immediate ? 'auto' : 'smooth' });
  }
}

export function getLenisInstance(): Lenis | null {
  return lenisInstance;
}
