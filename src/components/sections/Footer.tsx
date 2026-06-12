export default function Footer() {
  return (
    <footer className="bg-[#1a1208] text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2
          className="text-5xl mb-10"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          Taru Bali
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <h3 className="mb-4 uppercase tracking-wider text-sm">
              Explore
            </h3>

            <ul className="space-y-2">
              <li>Home</li>
              <li>About</li>
              <li>Products</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 uppercase tracking-wider text-sm">
              Contact
            </h3>

            <p>hello@tarubali.com</p>
            <p>Bali, Indonesia</p>
          </div>

          <div>
            <h3 className="mb-4 uppercase tracking-wider text-sm">
              Follow
            </h3>

            <ul className="space-y-2">
              <li>Instagram</li>
              <li>Pinterest</li>
              <li>Facebook</li>
            </ul>
          </div>

        </div>

        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="mt-12 px-6 py-3 border border-white/20 rounded-full hover:bg-white hover:text-black transition"
        >
          Back to Top ↑
        </button>

        <div className="mt-16 pt-8 border-t border-white/20 text-sm">
          © 2026 Taru Bali. All rights reserved.
        </div>

      </div>
    </footer>
  );
}