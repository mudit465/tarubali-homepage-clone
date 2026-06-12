import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useNavScroll
 *
 * Hides the navbar when scrolling DOWN past a threshold,
 * reveals it when scrolling UP. Also adds a frosted-glass
 * background once the user leaves the top of the page.
 *
 * @param navRef - ref attached to the <nav> element
 */
export function useNavScroll(navRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    // Initial state: transparent at the very top
    gsap.set(nav, { yPercent: 0 });

    function update() {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;
      const pastThreshold = currentScrollY > 80;

      // ── Background glass effect ──────────────────────────────────
      // Transitions from transparent to frosted once user scrolls past 80px.
      gsap.to(nav, {
        backgroundColor: pastThreshold
          ? 'rgba(250, 248, 242, 0.92)'
          : 'rgba(250, 248, 242, 0)',
        backdropFilter: pastThreshold ? 'blur(12px)' : 'blur(0px)',
        boxShadow: pastThreshold
          ? '0 1px 0 rgba(42, 31, 10, 0.08)'
          : '0 1px 0 rgba(42, 31, 10, 0)',
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });

      // ── Hide / show on scroll direction ─────────────────────────
      // Only hide after the user has scrolled past 120px
      // (avoids hiding on tiny accidental scrolls).
      if (currentScrollY > 120) {
        gsap.to(nav, {
          yPercent: scrollingDown ? -100 : 0,
          duration: 0.4,
          ease: scrollingDown ? 'power3.in' : 'power3.out',
          overwrite: 'auto',
        });
      } else {
        // Always show at the top
        gsap.to(nav, {
          yPercent: 0,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }

      lastScrollY = currentScrollY;
      ticking = false;
    }

    function onScroll() {
      // requestAnimationFrame batches rapid scroll events into
      // one repaint cycle — crucial for smooth performance.
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [navRef]);
}
