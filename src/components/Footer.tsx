import {
    FaTiktok,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="bg-[#6E1F2A] px-10 py-12 text-[#F7F4EF]">
            <div className="grid grid-cols-[1.2fr_1fr] gap-20">
                <div>
                    <p className="text-sm tracking-[0.35em] text-[#D8C7BE]">
                        ADÉRA (ah-deh-rah)
                    </p>

                    <h2 className="mt-5 max-w-md text-3xl font-light leading-tight">
                        Made from vision.
                        <br />
                        Made with intention.
                    </h2>

                    <p className="mt-6 max-w-md leading-7 text-[#E8DDD7]">
                        Adéra brings custom clothing from Nigerian designers closer to costumers around the world.
                    </p>

                    <a
                        href="/our-story"
                        className="mt-6 inline-block border-b border-[#F7F4EF] pb-1 text-xs tracking-[0.2em]"
                    >
                        OUR STORY
                    </a>
                </div>

                <div>
                    <div className="grid grid-cols-3 gap-12 text-center">
                        <div>
                            <p className="text-xs tracking-[0.3em] text-[#D8C7BE]">
                                NEED SOME HELP?
                            </p>

                            <div className="mt-5 flex flex-col gap-3 text-sm">
                                <a href="/contact">Contact Us</a>
                                <a href="/faq">FAQs</a>
                                <a href="/custom">Custom Orders</a>
                                <a href="/measurement-guide">Measurement Guide</a>
                                <a href="/customer-service">Customer Service</a>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs tracking-[0.3em] text-[#D8C7BE]">
                                ORDERS
                            </p>

                            <div className="mt-5 flex flex-col gap-3 text-sm">
                                <a href="/shipping-delivery">Shipping & Delivery</a>
                                <a href="/returns-exchanges">Returns & Exchanges</a>
                                <a href="/track-order">Track my order</a>
                            </div>
                        </div>
                        <div>
                            <p className="text-xs tracking-[0.3em] text-[#D8C7BE]">
                                ACCOUNT
                            </p>

                            <div className="mt-5 flex flex-col gap-3 text-sm">
                                <a href="/login">Login</a>
                                <a href="/signup">Signup</a>
                                <a href="/wishlist">Wishlist</a>

                            </div>
                        </div>
                    </div>
                    <div className="mt-10 flex justify-center gap-8 text-3xl">
                        <a href="#" aria-label="TikTok">
                            <FaTiktok />
                        </a>

                        <a href="#" aria-label="Facebook">
                            <FaFacebookF />
                        </a>

                        <a href="#" aria-label="Instagram">
                            <FaInstagram />
                        </a>

                        <a href="#" aria-label="X">
                            <FaXTwitter />
                        </a>

                        <a href="#" aria-label="YouTube">
                            <FaYoutube />
                        </a>
                    </div>
                </div>

            </div>

            <div className="mt-10">
                <div>
                    <p className="text-xs text-bold tracking-[0.35em] text-[#D8C7BE]">
                        JOIN THE WORLD OF ADÉRA
                    </p>

                    <p className="mt-5 max-w-md leading-7 text-[#E8DDD7]">
                        Be the first to know about new designs, collections, and everything Adéra.
                    </p>

                    <div className="mt-8 flex max-w-md border-b border-[#F7F4EF] pb-2">
                        <input
                            type="email"
                            placeholder="EMAIL  ADDRESS"
                            className="w-full bg-transparent text-sm outline-none placeholder:text-[#D8C7BE]"
                        />

                        <button className="text-xs tracking-[0.2em]">
                            JOIN
                        </button>
                    </div>
                </div>

            </div>
            <div className="mt-14 border-t border-[#D8C7BE]/40" />
            <div className="mt-8 text-center text-sm text-[#D8C7BE]">

                <p className="tracking-[0.2em]">
                    COPYRIGHT © 2026 ADÉRA. ALL RIGHTS RESERVED.
                </p>

                <div className="mt-3 flex justify-center gap-8 text-xs tracking-[0.15em]">
                    <a href="/privacy-policy">
                        PRIVACY POLICY
                    </a>

                    <a href="/terms-and-conditions">
                        TERMS & CONDITIONS
                    </a>
                </div>

            </div>





        </footer>
    );
}