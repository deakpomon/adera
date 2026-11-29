const products = [
    { id: 1, name: "LOOK 01", price: "$---" },
    { id: 2, name: "LOOK 02", price: "$---" },
    { id: 3, name: "LOOK 03", price: "$---" },
];

export default function Collection() {
  return (
    <section className="px-10 px-10 pt-1 pb-24">
      <p className="text-center text-sm tracking-[0.35em]">
        THE DEBUT COLLECTION
      </p>
      <div className="mt-14 grid grid-cols-3 gap-6">
        {products.map((product) => (
            <div key={product.id}>
                <div className="flex h-[420px] items-center justify-center bg-[#EEE8E1] transition duration-300 hover:bg-[#E7DED5]">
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
            </div>
        ))}
      </div>

    </section>
  );
}