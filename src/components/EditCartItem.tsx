"use client";

import { useState } from "react";
import type { CartItem } from "@/types/cart";
import { useCart } from "@/context/CartContext";

type Props = {
    item: CartItem;
    onClose: () => void;
};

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

export default function EditCartItem({ item, onClose }: Props) {
    const { updateCartItem } = useCart();

    const [measurements, setMeasurements] = useState({
        ...item.measurements,
    });

    const [specialRequests, setSpecialRequests] = useState(
        item.specialRequests
    );

    function handleSave() {
        const hasMissingMeasurements = requiredMeasurements.some(
            (name) =>
                !measurements[name] ||
                !Number.isFinite(Number(measurements[name])) ||
                Number(measurements[name]) <= 0
        );

        if (hasMissingMeasurements) {
            alert("Please complete all required measurements.");
            return;
        }

        updateCartItem({
            ...item,
            measurements,
            specialRequests,
        });

        onClose();
    }

    return (
        <div className="mt-6 border border-[#D8C7BE] p-6">
            <p className="text-sm tracking-[0.2em]">
                EDIT YOUR MEASUREMENTS
            </p>

            <p className="mt-3 text-xs text-[#8A817B]">
                Measurements in {item.unit === "in" ? "inches" : "centimeters"}.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
                {requiredMeasurements.map((name) => (
                    <label key={name} className="text-xs tracking-[0.1em]">
                        {name.toUpperCase()}
                        <span className="ml-1 text-[#6E1F2A]">*</span>

                        <div className="mt-2 flex border-b border-[#8A817B]">
                            <input
                                type="number"
                                min="0.1"
                                step="0.1"
                                value={measurements[name] ?? ""}
                                onChange={(e) =>
                                    setMeasurements((current) => ({
                                        ...current,
                                        [name]: e.target.value,
                                    }))
                                }
                                className="w-full min-w-0 bg-transparent py-2 outline-none"
                            />
                            <span className="py-2 text-[#8A817B]">
                                {item.unit.toUpperCase()}
                            </span>
                        </div>
                    </label>
                ))}
            </div>

            <div className="mt-8">
                <label
                    htmlFor={`requests-${item.cartItemId}`}
                    className="text-sm tracking-[0.2em]"
                >
                    SPECIAL REQUESTS
                </label>

                <textarea
                    id={`requests-${item.cartItemId}`}
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="mt-4 w-full resize-none border border-[#8A817B] bg-transparent p-4 text-sm outline-none"
                />
            </div>

            <div className="mt-8 flex gap-4">
                <button
                    type="button"
                    onClick={handleSave}
                    className="bg-[#6E1F2A] px-6 py-3 text-xs tracking-[0.15em] text-[#F7F4EF]"
                >
                    SAVE CHANGES
                </button>

                <button
                    type="button"
                    onClick={onClose}
                    className="border border-[#6E1F2A] px-6 py-3 text-xs tracking-[0.15em] text-[#6E1F2A]"
                >
                    CANCEL
                </button>
            </div>
        </div>
    );
}
