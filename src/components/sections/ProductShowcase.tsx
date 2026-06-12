export default function ProductShowcase() {
  return (
    <section className="py-20 bg-[#faf8f2]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Product Image */}
        <div className="sticky top-24">
          <img
            src="/images/body-oil.jpg"
            alt="Herbal Body Oil"
            className="rounded-2xl w-full h-[700px] object-cover shadow-xl"
          />
        </div>

        {/* Product Content */}
        <div>
          <p className="uppercase tracking-[0.25em] text-[#8b6e3a] text-sm mb-4">
            Signature Product
          </p>

          <h2
            className="text-4xl md:text-6xl mb-8 text-[#2a1f0a]"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            Herbal Body Oil
          </h2>

          <p className="text-lg text-[#5c4a28] leading-relaxed mb-8">
            Crafted from botanical extracts and inspired by traditional
            Balinese wellness rituals. Designed to deeply nourish the skin
            while creating a mindful daily self-care experience.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-white p-4 rounded-xl shadow-sm">
              🌿 Botanical Oils
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm">
              💧 Deep Hydration
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm">
              ✨ Daily Ritual
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm">
              🌱 Natural Ingredients
            </div>
          </div>

          <button className="px-8 py-4 rounded-full border border-[#2a1f0a] hover:bg-[#2a1f0a] hover:text-white transition-all duration-300">
            Explore Product
          </button>
        </div>

      </div>
    </section>
  );
}