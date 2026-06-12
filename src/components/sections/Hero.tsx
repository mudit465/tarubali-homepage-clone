export default function Hero() {
  return (
    <section className="py-32 bg-[#faf8f2] flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto text-center">
        <p className="uppercase tracking-[0.3em] text-sm text-[#8b6e3a] mb-6">
          Botanical Body Care
        </p>

        <h1
          className="
            text-5xl
            md:text-7xl
            lg:text-8xl
            font-light
            text-[#2a1f0a]
          "
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          Inspired by the Wisdom of Bali
        </h1>

        <p className="mt-8 text-lg max-w-2xl mx-auto text-[#5c4a28]">
          Natural formulations crafted with traditional Balinese ingredients
          for everyday rituals of self-care.
        </p>

        <button className="mt-10 px-8 py-4 border border-[#2a1f0a] rounded-full hover:bg-[#2a1f0a] hover:text-white transition-all duration-300">
          Explore Collection
        </button>
      </div>
    </section>
  );
}