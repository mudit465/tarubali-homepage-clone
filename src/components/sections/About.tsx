import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  if (!sectionRef.current) return;

  gsap.fromTo(
    sectionRef.current,
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
    }
  );
}, []);

  return (
    <section
      ref={sectionRef}
       className="py-16 md:py-20 bg-[#faf8f2]"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left */}
          <div>
            <p className="uppercase tracking-[0.25em] text-[#8b6e3a] text-sm mb-4">
              Our Story
            </p>

            <h2
              className="text-4xl md:text-6xl font-semibold text-[#1a1208] leading-tight"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Rooted in Balinese Wisdom
            </h2>

            <div className="w-20 h-[2px] bg-[#c49a4a] mt-6"></div>
          </div>

          {/* Right */}
          <div>
            <p className="text-lg leading-relaxed text-[#5c4a28] mb-8">
              Inspired by centuries-old Balinese wellness traditions,
              Taru Bali blends botanical ingredients with modern craftsmanship
              to create rituals that nourish both body and mind.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <h3 className="font-semibold text-[#2a1f0a]">
                  100% Natural
                </h3>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm">
                <h3 className="font-semibold text-[#2a1f0a]">
                  Botanical Oils
                </h3>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm">
                <h3 className="font-semibold text-[#2a1f0a]">
                  Ethical Sourcing
                </h3>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm">
                <h3 className="font-semibold text-[#2a1f0a]">
                  Daily Rituals
                </h3>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}