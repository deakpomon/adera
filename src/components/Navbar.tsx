
"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { FiShoppingBag } from "react-icons/fi";

export default function Navbar() {
    const { cartCount } = useCart();

    return (
        <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between bg-[#F7F4EF] px-10 py-6">
            <Link
                href="/"
                className="text-2xl font-semibold tracking-[0.2em] text-[#6E1F2A]"
            >
                adéra
            </Link>

            <div className="flex gap-8 text-sm tracking-wide">
                <a href="#">NEW IN</a>
                <Link href="/shop">SHOP</Link>
                <Link href="/custom">CUSTOM</Link>
                <a href="#">ACCESSORIES</a>
                <a href="#">OCCASIONS</a>
            </div>

            <div className="flex items-center gap-5 text-lg">
                <button type="button" aria-label="Wishlist">
                    ♡
                </button>

                <Link
                    href="/cart"
                    aria-label={`Shopping bag with ${cartCount} items`}
                    className="relative flex items-center gap-2"
                >
                    <FiShoppingBag size={21} />

                    {cartCount > 0 && (
                        <span className="text-xs text-[#6E1F2A]">
                            {cartCount}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
}
