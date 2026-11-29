"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

type Product = (typeof products)[number];

export default function ProductOrderForm({
    product,
}: {
    product: Product;
}) {
    const [unit, setUnit] = useState<"in" | "cm">("in");
    const [measurements, setMeasurements] = useState<Record<string, string>>({});
    const [specialRequests, setSpecialRequests] = useState("");
    const { addToCart } = useCart();

    function handleAddToCart() {
        const requiredMeasurements = [
            "Bust",
            "Underbust",
            "Waist",
            "Hips",
            "Shoulder",
            "Shoulder to Waist",
            "Full Length",
            "Knee Length",
        ];

        const hasMissingMeasurements = requiredMeasurements.some(
            (name) =>
                !measurements[name] ||
                Number(measurements[name]) <= 0
        );

        if (hasMissingMeasurements) {
            alert("Please complete all your measurements before adding to cart.");
            return;
        }

        const item = {
            cartItemId: crypto.randomUUID(),
            productId: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            quantity: 1,
            unit,
            measurements: { ...measurements },
            specialRequests,
        }
        addToCart(item);
        alert(`${product.name} added to cart!`);
    }

    return (
        <div className="mt-10">
            <div className="mt-10">
                <div className="flex items-center justify-between">
                    <p className="text-sm tracking-[0.2em]">
                        YOUR MEASUREMENTS
                    </p>

                    <Link
                        href="/measurement-guide"
                        className="text-xs text-[#6E1F2A] underline underline-offset-4"
                    >
                        HOW TO TAKE YOUR MEASUREMENT
                    </Link>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#665D57]">
                    Enter your measurements in {unit === "in" ? "inches" : "centimeters"}.
                </p>

                <div className="mt-5 flex items-center gap-3">
                    <p className="mr-2 text-xs tracking-[0.15em]">
                        UNIT
                    </p>

                    <button
                        type="button"
                        onClick={() => setUnit("in")}
                        className={`border border-[#6E1F2A] px-4 py-2 text-xs focus:outline-none ${unit === "in"
                            ? "bg-[#6E1F2A] text-[#F7F4EF]"
                            : "bg-transparent text-[#6E1F2A]"
                            }`}
                    >
                        INCHES
                    </button>

                    <button
                        type="button"
                        onClick={() => setUnit("cm")}
                        className={`border border-[#6E1F2A] px-4 py-2 text-xs focus:outline-none ${unit === "cm"
                            ? "bg-[#6E1F2A] text-[#F7F4EF]"
                            : "bg-transparent text-[#6E1F2A]"
                            }`}
                    >
                        CM
                    </button>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    {[
                        "Bust",
                        "Underbust",
                        "Waist",
                        "Hips",
                        "Shoulder",
                        "Shoulder to Waist",
                        "Full Length",
                        "Knee Length",
                    ].map((measurement) => (
                        <label key={measurement} className="text-xs tracking-[0.15em]">
                            {measurement.toUpperCase()}
                            <span className="ml-1 text-[#6E1F2A]">*</span>

                            <p className="mt-2 text-xs text-[#8A817B]">
                                * All measurements are required.
                            </p>
                            <div className="mt-2 flex border-b border-[#8A817B]">
                                <input
                                    type="number"
                                    step="0.1"
                                    value={measurements[measurement] || ""}
                                    onChange={(e) =>
                                        setMeasurements({
                                            ...measurements,
                                            [measurement]: e.target.value,
                                        })
                                    }
                                    className="w-full bg-transparent py-2 outline-none"
                                />
                                <span className="py-2 text-[#8A817B]">
                                    {unit === "in" ? "IN" : "CM"}
                                </span>
                            </div>
                        </label>
                    ))}
                </div>
            </div>
            <div className="mt-10">
                <p className="text-sm tracking-[0.2em]">
                    SPECIAL REQUESTS
                </p>

                <p className="mt-3 text-sm leading-6 text-[#665D57]">
                    Need a small adjustment to this design? Let us know below.
                </p>

                <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="e.g. slightly longer length, no slit, longer sleeve..."
                    rows={2}
                    className="mt-5 w-full resize-none border border-[#8A817B] bg-transparent p-4 text-sm outline-none placeholder:text-[#8A817B]"
                />

                <div className="mt-5 border-l-2 border-[#6E1F2A] pl-4">
                    <p className="text-sm leading-6 text-[#665D57]">
                        Looking to make significant changes to this design?
                    </p>

                    <Link
                        href="/custom"
                        className="mt-1 inline-block text-xs tracking-[0.15em] text-[#6E1F2A] underline underline-offset-4"
                    >
                        START A CUSTOM ORDER
                    </Link>
                </div>
            </div>

            <button
                type="button"
                onClick={handleAddToCart}
                className="mt-10 w-full bg-[#6E1F2A] px-6 py-4 text-sm tracking-[0.2em] text-[#F7F4EF]"
            >
                ADD TO CART
            </button>
        </div>
    );

}
