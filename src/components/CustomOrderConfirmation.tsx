import Link from "next/link";
import { useEffect, useRef } from "react";

export default function CustomOrderConfirmation({
    referenceId,
    email,
}: {
    referenceId: string;
    email: string;
}) {

    const confirmationRef = useRef<HTMLElement>(null);

    useEffect(() => {
        confirmationRef.current?.scrollIntoView({
            behavior: "instant",
            block: "start",
        });
    }, []);

    return (
        <section
            ref={confirmationRef}
            className="mx-auto max-w-2xl px-6 py-16 text-center scroll-mt-24"
        >

            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#6E1F2A]">
                <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6E1F2A"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M5 12l4 4L19 6" />
                </svg>
            </div>

            <p className="mb-5 text-xs tracking-[0.3em] text-[#6E1F2A]">
                THE ADÉRA COLLECTIVE
            </p>

            <h2 className="mb-6 text-4xl text-[#241F1C] md:text-5xl">
                Your vision starts here.
            </h2>

            <p className="mx-auto max-w-lg text-sm leading-7 text-[#8A817B]">
                Thank you for trusting adéra with your vision.
                Your custom design request has been received,
                and we're excited to bring it to life.
            </p>

            {/* Request reference */}
            <div className="my-10 bg-[#EEE8E1] px-6 py-8">
                <p className="mb-3 text-xs tracking-[0.2em] text-[#8A817B]">
                    YOUR REQUEST REFERENCE
                </p>

                <p className="text-2xl tracking-widest text-[#6E1F2A]">
                    {referenceId}
                </p>

                <p className="mt-3 text-xs text-[#8A817B]">
                    Please keep this reference for future correspondence.
                </p>
            </div>

            {/* Response window */}
            <p className="mb-3 text-sm font-medium text-[#6E1F2A]">
                Expect an update within 1-3 business days.
            </p>

            <p className="break-all text-sm text-[#8A817B]">
                We will contact you at {email}.
            </p>

            {/* Next steps */}
            <div className="my-10 border-y border-[#D8C7BE] py-10 text-left">

                <h3 className="mb-8 text-center text-xs tracking-[0.25em]">
                    WHAT HAPPENS NEXT?
                </h3>

                <div className="space-y-8">
                    {[
                        {
                            title: "Design Review",
                            description:
                                "Our team carefully reviews your vision and inspiration.",
                        },
                        {
                            title: "Tailoring Consultation",
                            description:
                                "We will assess fabric, and design requirements.",
                        },
                        {
                            title: "Your Personalized Quote",
                            description:
                                "We'll contact you with pricing or any additional questions.",
                        },
                    ].map((step, index) => (
                        <div key={step.title} className="flex gap-5">
                            <span className=" text-2xl text-[#6E1F2A]">
                                0{index + 1}
                            </span>

                            <div>
                                <h4 className="mb-2 text-sm font-medium">
                                    {step.title}
                                </h4>

                                <p className="text-sm leading-6 text-[#8A817B]">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Link
                href="/shop"
                className="inline-block bg-[#6E1F2A] px-10 py-4 text-xs tracking-[0.2em] text-[#F7F4EF] transition hover:bg-[#541720]"
            >
                CONTINUE EXPLORING
            </Link>

            <p className="mt-8 text-sm italic text-[#8A817B]">
                Your vision, made to wear.
            </p>

        </section>
    );
}