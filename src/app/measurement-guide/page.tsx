import Navbar from "@/components/Navbar";

export default function MeasurementGuidePage() {
    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C]">
            <Navbar />

            <section className="px-10 pt-28 pb-20">
                <p className="text-xs tracking-[0.35em] text-[#8A817B]">
                    ADÉRA GUIDE
                </p>

                <h1 className="mt-4 text-5xl font-light">
                    HOW TO TAKE YOUR MEASUREMENTS
                </h1>

                <p className="mt-5 max-w-2xl leading-7 text-[#665D57]">
                    Use a soft measuring tape and keep it comfortably fitted against the body without pulling too tightly.
                </p>
            </section>
        </main>
    );
}