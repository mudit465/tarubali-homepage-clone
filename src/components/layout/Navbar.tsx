import { useRef } from 'react';
import { HamburgerButton } from '../ui/HamburgerButton';
import { MobileMenu } from './MobileMenu';
import { useMenu } from '../../context/MenuContext';
import { useNavScroll } from '../../hooks/useNavScroll';
import { NAV_CONFIG } from '../../context/navData';

/**
 * Navbar
 *
 * ┌──────────────────────────────────────────────────────────────────┐
 * │  LAYOUT (desktop, max-width wrapper centered)                    │
 * │                                                                  │
 * │  [Logo / wordmark]   [Partnership]  [Shop ↗]  [☰ Menu]          │
 * │                                                                  │
 * │  LAYOUT (mobile)                                                 │
 * │                                                                  │
 * │  [Logo]                                          [☰ Menu]        │
 * └──────────────────────────────────────────────────────────────────┘
 *
 * GSAP behaviors (handled in useNavScroll):
 *  1. Transparent at top → frosted glass after 80px scroll
 *  2. Slides up (hidden) on scroll DOWN → slides down on scroll UP
 *
 * The <nav> is position:fixed so it sits above all content.
 * z-index ladder:
 *   nav        → z-[80]
 *   backdrop   → z-[90]
 *   menu panel → z-[100]
 *   hamburger  → z-[110]  (always on top so user can close menu)
 */
export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const { isOpen, toggleMenu } = useMenu();

  // Attach scroll-driven hide/show + glass effect
  useNavScroll(navRef);

  return (
    <>
      <nav
        ref={navRef}
        className="
          fixed top-0 left-0 right-0 z-[80]
          transition-none          /* let GSAP handle all transitions */
        "
        aria-label="Main navigation"
      >
        <div className="
          max-w-[1400px] mx-auto
          px-6 md:px-10 lg:px-16
          h-[68px] md:h-[76px]
          flex items-center justify-between
          gap-6
        ">
          {/* ── Logo ──────────────────────────────────────────────── */}
          <a
            href="/"
            aria-label="Taru Bali — go to homepage"
            className="
              flex-shrink-0
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#c49a4a]
              focus-visible:ring-offset-4 rounded-sm
            "
          >
            <LogoWordmark />
          </a>

          {/* ── Desktop links (hidden on mobile) ──────────────────── */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_CONFIG.topLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="
                  text-[13px] tracking-[0.06em]
                  text-[#2a1f0a]/80 hover:text-[#2a1f0a]
                  transition-colors duration-200
                  focus-visible:outline-none focus-visible:underline
                  group relative
                "
              >
                {link.label}
                {link.external && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block text-[10px] opacity-50"
                  >
                    ↗
                  </span>
                )}
                {/* Underline draw on hover */}
                <span
                  aria-hidden="true"
                  className="
                    absolute -bottom-0.5 left-0 right-0 h-[1px]
                    bg-[#c49a4a] origin-left
                    scale-x-0 group-hover:scale-x-100
                    transition-transform duration-300 ease-out
                  "
                />
              </a>
            ))}
          </div>

          {/* ── Hamburger (always visible) ────────────────────────── */}
          <HamburgerButton
            isOpen={isOpen}
            onClick={toggleMenu}
            color="#2a1f0a"
          />
        </div>
      </nav>

      {/* Mobile menu (rendered in a portal-like pattern — outside the nav flow) */}
      <MobileMenu />
    </>
  );
}

/* ── Logo wordmark ────────────────────────────────────────────────── */
// SVG text wordmark so it scales perfectly at any DPI.
// Using inline SVG avoids a network request for a logo font.
function LogoWordmark() {
  return (
    <div className="flex flex-col leading-none select-none">
      <span
        className="
          text-[18px] md:text-[20px]
          font-light tracking-[0.28em]
          text-[#2a1f0a]
          [font-family:'Cormorant_Garamond',Georgia,serif]
          uppercase
        "
      >
        Taru Bali
      </span>
      <span
        className="
          text-[8px] tracking-[0.22em]
          text-[#8b6e3a] uppercase
          mt-0.5
        "
      >
        Botanical Body Care
      </span>
    </div>
  );
}
