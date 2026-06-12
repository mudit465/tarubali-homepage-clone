import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { NAV_CONFIG } from '../../context/navData';
import { useMenu } from '../../context/MenuContext';
import type { NavLink } from '../../types/nav';

/**
 * MobileMenu
 *
 * A full-viewport overlay that slides in from the right.
 *
 * GSAP Animation breakdown:
 * ┌─────────────────────────────────────────────────────────────────┐
 * │ OPEN sequence (timeline plays forward):                         │
 * │  0ms  — overlay clips from xPercent:100 → 0 (slides in)        │
 * │ 100ms — nav groups stagger in: y:30 opacity:0 → y:0 opacity:1  │
 * │ 200ms — footer links fade in                                    │
 * │                                                                 │
 * │ CLOSE sequence (timeline reverses):                             │
 * │  Everything plays backward at faster speed                      │
 * └─────────────────────────────────────────────────────────────────┘
 */
export function MobileMenu() {
  const { isOpen, closeMenu } = useMenu();

  // DOM refs for animation targets
  const overlayRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<HTMLDivElement[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Build the GSAP timeline once on mount
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    // Set initial hidden state — off to the right
    gsap.set(overlay, { xPercent: 100 });
    gsap.set(groupRefs.current, { y: 30, opacity: 0 });
    gsap.set(footerRef.current, { opacity: 0 });

    tlRef.current = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.out' },
    })
      // Step 1: slide overlay in
      .to(overlay, {
        xPercent: 0,
        duration: 0.55,
        ease: 'power4.out',
      })
      // Step 2: stagger-reveal each nav group (starts 150ms into step 1)
      .to(
        groupRefs.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08, // each group appears 80ms after the previous
        },
        '-=0.35', // overlap with step 1
      )
      // Step 3: footer links fade in
      .to(
        footerRef.current,
        { opacity: 1, duration: 0.4 },
        '-=0.2',
      );

    return () => {
      tlRef.current?.kill();
    };
  }, []);

  // Drive the timeline based on menu state
  useEffect(() => {
    if (isOpen) {
      tlRef.current?.timeScale(1).play();
    } else {
      // Play in reverse at 1.5× speed for a snappier close
      tlRef.current?.timeScale(1.5).reverse();
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) closeMenu();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeMenu]);

  // Helper to register group refs without gaps
  function setGroupRef(el: HTMLDivElement | null, index: number) {
    if (el) groupRefs.current[index] = el;
  }

  return (
    <>
      {/* Backdrop — semi-transparent dark, only visible when open */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`
          fixed inset-0 z-[90] bg-[#1a1208]/40
          transition-opacity duration-500
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      />

      {/* Menu panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        ref={overlayRef}
        className="
          fixed top-0 right-0 bottom-0 z-[100]
          w-full max-w-[420px]
          bg-[#faf8f2]
          flex flex-col
          overflow-y-auto
          pt-24 pb-8 px-8
        "
      >
        {/* Nav groups */}
        <nav className="flex-1">
          {NAV_CONFIG.groups.map((group, gi) => (
            <div
              key={group.title}
              ref={(el) => setGroupRef(el, gi)}
              className="mb-10"
            >
              {/* Group heading */}
              <p className="
                text-[10px] tracking-[0.15em] uppercase
                text-[#8b6e3a] font-medium mb-4
              ">
                {group.title}
              </p>

              {/* Links */}
              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <MenuLink link={link} onClose={closeMenu} />
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Language switcher */}
          <div
            ref={(el) => setGroupRef(el, NAV_CONFIG.groups.length)}
            className="flex gap-3 mt-2 mb-10"
          >
            {NAV_CONFIG.languages.map((lang) => (
              <button
                key={lang}
                className="
                  text-xs tracking-widest text-[#8b6e3a]
                  hover:text-[#2a1f0a] transition-colors duration-200
                  focus-visible:outline-none focus-visible:underline
                "
              >
                {lang}
              </button>
            ))}
          </div>
        </nav>

        {/* Footer links inside menu */}
        <div
          ref={footerRef}
          className="border-t border-[#2a1f0a]/10 pt-6 space-y-3"
        >
          <p className="text-[10px] tracking-[0.12em] uppercase text-[#8b6e3a] font-medium mb-4">
            Have a Question?
          </p>
          {NAV_CONFIG.footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              onClick={closeMenu}
              className="
                block text-sm text-[#2a1f0a]/70
                hover:text-[#2a1f0a] transition-colors duration-200
                focus-visible:outline-none focus-visible:underline
              "
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

/* ── Individual animated menu link ──────────────────────────────── */

interface MenuLinkProps {
  link: NavLink;
  onClose: () => void;
}

function MenuLink({ link, onClose }: MenuLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Subtle underline-draw hover effect using GSAP on the ::after pseudo-element
  // We simulate it by animating a real div instead (pseudo-elements aren't in the DOM).
  const lineRef = useRef<HTMLSpanElement>(null);

  function onMouseEnter() {
    gsap.to(lineRef.current, {
      scaleX: 1,
      duration: 0.35,
      ease: 'power2.out',
      transformOrigin: 'left center',
    });
    gsap.to(ref.current, {
      x: 6,
      duration: 0.3,
      ease: 'power2.out',
    });
  }

  function onMouseLeave() {
    gsap.to(lineRef.current, {
      scaleX: 0,
      duration: 0.3,
      ease: 'power2.in',
      transformOrigin: 'right center',
    });
    gsap.to(ref.current, {
      x: 0,
      duration: 0.3,
      ease: 'power2.out',
    });
  }

  return (
    <div
      className="relative overflow-hidden inline-block"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <a
        ref={ref}
        href={link.href}
        target={link.external ? '_blank' : undefined}
        rel={link.external ? 'noopener noreferrer' : undefined}
        onClick={onClose}
        className="
          block text-[2rem] leading-tight font-light
          text-[#2a1f0a] tracking-tight
          focus-visible:outline-none focus-visible:underline
          [font-family:'Cormorant_Garamond',Georgia,serif]
        "
      >
        {link.label}
      </a>
      {/* Animated underline */}
      <span
        ref={lineRef}
        aria-hidden="true"
        className="
          block h-[1px] bg-[#c49a4a]
          origin-left scale-x-0
        "
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
