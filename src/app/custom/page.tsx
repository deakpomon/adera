import Navbar from "@/components/Navbar";
import Link from "next/link";
import CustomOrderForm from "@/components/CustomOrderForm";

export default function CustomPage() {
    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C]">
            <Navbar />

            <section className="mx-auto max-w-6xl px-6 pb-24 pt-36 md:px-10">
                <p className="text-xs tracking-[0.35em] text-[#8A817B]">
                    ADÉRA CUSTOM
                </p>

                <h1 className="mt-5 text-5xl font-light md:text-7xl">
                    MADE FOR YOU
                </h1>

                <p className="mt-8 max-w-2xl text-base leading-8 text-[#665D57]">
                    Have a design in mind? Share your inspiration and tell us
                    what you envision. We'll help bring your idea to life
                    through our made-to-order process.
                </p>

                <div className="mt-14 border-t border-[#D8C7BE] pt-10">
                    <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                        YOUR DESIGN JOURNEY
                    </p>

                    <div className="mt-8 grid gap-8 md:grid-cols-3">
                        {[
                            {
                                number: "01",
                                title: "Share Your Vision",
                                description:
                                    "Upload inspiration and describe your ideal piece.",
                            },
                            {
                                number: "02",
                                title: "Refine the Details",
                                description:
                                    "Tell us about your preferred silhouette, fabric, and finishing touches.",
                            },
                            {
                                number: "03",
                                title: "Request a Quote",
                                description:
                                    "Submit your details for a personalized review and quote.",
                            },
                        ].map((step) => (
                            <div key={step.number}>
                                <p className="text-sm text-[#6E1F2A]">
                                    {step.number}
                                </p>

                                <h2 className="mt-4 text-xl">
                                    {step.title}
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-[#665D57]">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 border-t border-[#D8C7BE] pt-10">
                    <h2 className="text-2xl font-light">
                        YOUR CUSTOM DESIGN
                    </h2>

                    <CustomOrderForm />

                    <Link
                        href="/shop"
                        className="mt-8 inline-block text-xs tracking-[0.15em] text-[#6E1F2A] underline underline-offset-4"
                    >
                        OR EXPLORE THE COLLECTION
                    </Link>
                </div>
            </section>
        </main>
    );
}
