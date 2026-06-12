export default function FAQ() {
  const faqs = [
    "How do I use the botanical oil?",
    "Can I use it on sensitive skin?",
    "Are the ingredients ethically sourced?",
    "How often should I apply it?",
  ];

  return (
    <section className="py-32 bg-[#faf8f2]">
      <div className="max-w-4xl mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl mb-12 text-[#2a1f0a]"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-[#d8d0c4] pb-6 cursor-pointer hover:opacity-80 transition"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl text-[#2a1f0a]">
                  {faq}
                </h3>

                <span className="text-2xl text-[#8b6e3a]">
                  +
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}