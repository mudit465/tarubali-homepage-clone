import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface HamburgerProps {
  isOpen: boolean;
  onClick: () => void;
  /** Color of the lines — defaults to dark brown */
  color?: string;
}

/**
 * HamburgerButton
 *
 * Three lines that morph into an × when the menu is open.
 *
 * Animation breakdown:
 * - Line 1: translates DOWN and rotates +45°
 * - Line 2 (middle): fades out + scales to 0
 * - Line 3: translates UP and rotates -45°
 *
 * We use a GSAP timeline so all three tweens are perfectly
 * synchronised and reversible.
 */
export function HamburgerButton({
  isOpen,
  onClick,
  color = '#2a1f0a',
}: HamburgerProps) {
  const line1 = useRef<SVGLineElement>(null);
  const line2 = useRef<SVGLineElement>(null);
  const line3 = useRef<SVGLineElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Build the timeline once on mount.
    // paused: true → we control playback manually via isOpen.
    tlRef.current = gsap.timeline({ paused: true })
      .to(line1.current, {
        attr: { y1: 12, y2: 12 }, // move line 1 to the center Y
        duration: 0.2,
        ease: 'power2.inOut',
      }, 0)
      .to(line3.current, {
        attr: { y1: 12, y2: 12 }, // move line 3 to the center Y
        duration: 0.2,
        ease: 'power2.inOut',
      }, 0)
      .to(line2.current, {
        opacity: 0,
        duration: 0.15,
      }, 0)
      .to(line1.current, {
        rotation: 45,
        transformOrigin: '50% 50%',
        duration: 0.25,
        ease: 'power2.inOut',
      }, 0.2)
      .to(line3.current, {
        rotation: -45,
        transformOrigin: '50% 50%',
        duration: 0.25,
        ease: 'power2.inOut',
      }, 0.2);

    return () => {
      tlRef.current?.kill();
    };
  }, []);

  // Drive the timeline forward or backward based on isOpen.
  useEffect(() => {
    if (isOpen) {
      tlRef.current?.play();
    } else {
      tlRef.current?.reverse();
    }
  }, [isOpen]);

  return (
    <button
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      onClick={onClick}
      className="
        relative z-[110] flex items-center justify-center
        w-10 h-10 rounded-full
        transition-colors duration-200
        hover:bg-[rgba(42,31,10,0.06)]
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#c49a4a] focus-visible:ring-offset-2
      "
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <line
          ref={line1}
          x1="3" y1="6" x2="21" y2="6"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          ref={line2}
          x1="3" y1="12" x2="21" y2="12"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <line
          ref={line3}
          x1="3" y1="18" x2="21" y2="18"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
