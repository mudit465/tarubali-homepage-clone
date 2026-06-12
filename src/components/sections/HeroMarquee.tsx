import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    gsap.to(marqueeRef.current, {
      x: "-50%",
      duration: 20,
      repeat: -1,
      ease: "none",
    });
  }, []);

  const images = [
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
  ];

  return (
    <section className="overflow-hidden py-10 bg-[#faf8f2]">
      <div
        ref={marqueeRef}
        className="flex gap-6 w-max"
      >
        {[...images, ...images].map((src, index) => (
          <img
            key={index}
            src={src}
            alt=""
            className="w-[420px] h-[520px] object-cover rounded-xl flex-shrink-0"
          />
        ))}
      </div>
    </section>
  );
}