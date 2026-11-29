"use client";

import { useState } from "react"
import Link from "next/link";

export default function MeasurementsForm() {
    const [unit, setUnit] = useState<"in" | "cm">("in");
    const [values, setValues] = useState<Record<string, string>>({});


    const measurement = [
        "Bust",
        "Underbust",
        "Waist",
        "Hips",
        "Shoulder to Shoulder",
        "Shoulder to Waist",
        "Waist to Floor",
        "Full Length",
        "Knee Length",
    ];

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
                        HOW TO GET YOU MEASUREMENT
                    </Link>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#665D57]">
                    Enter your measurements.
                </p>

                <div className="mt=5 flex iems-cener gap-3">
                    <p className="mr-2 text-xs tacking-[0.15em]">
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

                            <div className="mt-2 flex border-b border-[#8A817B]">
                                <input
                                    type="number"
                                    step="0.1"
                                    value={values[measurement] || ""}
                                    onChange={(e) =>
                                        setValues({
                                            ...values,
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
        </div>
    )
}