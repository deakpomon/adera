import Navbar from "@/components/Navbar";
import { products } from "@/data/products";
import Link from "next/link";

export default function ShopPage() {
    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C]">
            <Navbar />
            <section className="px-10 pt-20 pb-12 text-center">
                <p className="text-sm tracking-[0.35em] text-[#8A817B]">
                    THE COLLECTION
                </p>

                <h1 className="mt-5 text-5xl font-light">
                    SHOP ADÉRA
                </h1>

                <p className="mx-auto mt-5 max-w-xl leading-7 text-[#605A54]">
                    Made to order pieces designed to be yours.
                </p>
            </section>

            <div className="mx-10 border-t border-dashed border-[#6E1F2A]" />
            <section className="px-10 py-16">
                <div className="grid grid-cols-3 gap-6">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/shop/${product.slug}`}
                            className="block"
                        >
                            <div className="flex h-[520px] items-center justify-center bg-[#EEE8E1]">
                                <p className="text-xs tracking-[0.3em] text-[#8A817B]">
                                    COMING SOON
                                </p>
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                                <p className="text-sm tracking-[0.2em]">
                                    {product.name}
                                </p>

                                <p className="text-sm">
                                    {product.price}
                                </p>
                            </div>

                            <p className="mt-2 text-xs tracking-[0.15em] text-[#8A817B]">
                                MADE TO ORDER
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}