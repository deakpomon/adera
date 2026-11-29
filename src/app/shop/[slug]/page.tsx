import Navbar from "@/components/Navbar";
import { products } from "@/data/products";
import ProductOrderForm from "@/components/ProductOrderForm";
import { notFound } from "next/navigation";

export default async function ProductPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const product = products.find((item) => item.slug === slug);
    if (!product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#F7F4EF] text-[#241F1C]">
            <Navbar />

            <section className="grid grid-cols-2 gap-12 px-10 pt-28 pb-20">
                <div className="flex h-[700px] items-center justify-center bg-[#EEE8E1]">
                    <p className="text-xs tracking-[0.3em] text-[#8A817B]">
                        PRODUCT IMAGE COMING SOON
                    </p>
                </div>

                <div className="pt-10">
                    <p className="text-xs tracking-[0.35em] text-[#8A817B]">
                        ADÉRA
                    </p>

                    <h1 className="mt-4 text-5xl font-light">
                        {product.name}
                    </h1>

                    <p className="mt-5 text-lg">
                        {product.price}
                    </p>

                    <ProductOrderForm product={product} />

                    <p className="mt-8 text-sm leading-6 text-[#665D57]">
                        This piece is made to order. Please allow additional time for production before shipping.
                    </p>
                </div >
            </section>
        </main >
    );
}