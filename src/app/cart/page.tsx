
"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import EditCartItem from "@/components/EditCartItem";

export default function CartPage() {
    const { cart, removeFromCart, cartCount } = useCart();
    const [editingItemId, setEditingItemId] = useState<string | null>(null);

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C]">
            <Navbar />

            <section className="px-10 pt-32 pb-20">
                <p className="text-xs tracking-[0.35em] text-[#8A817B]">
                    YOUR SELECTION
                </p>

                <h1 className="mt-4 text-5xl font-light">
                    YOUR BAG
                </h1>

                {cart.length === 0 ? (
                    <div className="mt-16 text-center">
                        <p className="text-[#665D57]">
                            Your bag is currently empty.
                        </p>

                        <Link
                            href="/shop"
                            className="mt-8 inline-block bg-[#6E1F2A] px-8 py-4 text-xs tracking-[0.2em] text-[#F7F4EF]"
                        >
                            EXPLORE THE COLLECTION
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="mt-12 space-y-8">
                            {cart.map((item) => (
                                <div
                                    key={item.cartItemId}
                                    className="grid grid-cols-[180px_1fr] gap-8 border-b border-[#D8C7BE] pb-8"
                                >
                                    <div className="flex h-56 items-center justify-center bg-[#EEE8E1]">
                                        <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                                            ADÉRA
                                        </p>
                                    </div>

                                    <div>
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <h2 className="text-xl">
                                                    {item.name}
                                                </h2>
                                                <p className="mt-2 text-sm">
                                                    {item.price}
                                                </p>
                                            </div>

                                            <div className="flex gap-5">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setEditingItemId(
                                                            editingItemId === item.cartItemId ? null : item.cartItemId
                                                        )
                                                    }
                                                    className="text-xs tracking-[0.15em] text-[#6E1F2A] underline underline-offset-4"
                                                >
                                                    EDIT DETAILS
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(item.cartItemId)}
                                                    className="text-xs tracking-[0.15em] text-[#6E1F2A] underline underline-offset-4"
                                                >
                                                    REMOVE
                                                </button>
                                            </div>
                                        </div>

                                        <p className="mt-6 text-xs tracking-[0.15em] text-[#8A817B]">
                                            MEASUREMENTS ({item.unit.toUpperCase()})
                                        </p>

                                        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                                            {Object.entries(item.measurements).map(
                                                ([name, value]) => (
                                                    <p key={name}>
                                                        {name}: {value} {item.unit}
                                                    </p>
                                                )
                                            )}
                                        </div>

                                        {item.specialRequests && (
                                            <div className="mt-5">
                                                <p className="text-xs tracking-[0.15em] text-[#8A817B]">
                                                    SPECIAL REQUESTS
                                                </p>
                                                <p className="mt-2 text-sm">
                                                    {item.specialRequests}
                                                </p>
                                            </div>
                                        )}

                                        {editingItemId === item.cartItemId && (
                                            <EditCartItem
                                                item={item}
                                                onClose={() => setEditingItemId(null)}
                                            />
                                        )}

                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12 ml-auto max-w-md border-t border-[#6E1F2A] pt-8">
                            <h2 className="text-xl font-light tracking-[0.15em]">
                                ORDER SUMMARY
                            </h2>

                            <div className="mt-6 flex justify-between text-sm">
                                <span>ITEMS</span>
                                <span>{cartCount}</span>
                            </div>

                            <div className="mt-4 flex justify-between text-sm">
                                <span>PRICING</span>
                                <span>Confirmed before checkout</span>
                            </div>

                            <p className="mt-6 text-xs leading-6 text-[#8A817B]">
                                Final pricing may vary depending on your measurements,
                                customization requests, and production requirements.
                            </p>

                            <button
                                type="button"
                                disabled
                                className="mt-8 w-full cursor-not-allowed bg-[#6E1F2A] px-6 py-4 text-xs tracking-[0.2em] text-[#F7F4EF] opacity-50"
                            >
                                CHECKOUT COMING SOON
                            </button>
                        </div>
                    </>
                )}
            </section>
        </main>
    );
}
