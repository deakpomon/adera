const steps = [
  {
    number: "01",
    title: "Choose your path",
    description:
      "Shop an Adéra design or start with your own inspiration.",
  },
  {
    number: "02",
    title: "Share your details",
    description:
      "Provide your measurements, preferences, and any custom details.",
  },
  {
    number: "03",
    title: "Made for you",
    description:
      "Your piece is crafted to order with care and attention to detail.",
  },
  {
    number: "04",
    title: "Delivered to you",
    description:
      "Your finished piece is carefully packaged and shipped to you.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#F7F4EF] px-10 py-24">
      <p className="text-center text-xs tracking-[0.35em]">
        HOW ADÉRA WORKS
      </p>

      <h2 className="mx-auto mt-5 max-w-2xl text-center text-4xl font-light">
        From vision to finished piece.
      </h2>
    </section>
  );
}