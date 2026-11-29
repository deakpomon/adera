export default function ShopOptions() {
    return (
        <section className="bg-[#F7F4EF] px-10 pt-10 pb-10">
            <p className="text-center text-sm tracking-[0.35em]">
                MADE YOUR WAY
            </p>

            <h2 className="mx-auto mt-5 max-w-2xl text-center font-light text-4xl">
                Two ways to make it yours.
            </h2>

            <div className="mt-16 border-t border-dashed border-[#6E1F2A]">

                <div className="grid grid-cols-[80px_1fr] border-b border-dashed border-[#6E1F2A] py-12">

                    <p className="text-xs tracking-[0.35em] text-[#6E1F2A]">
                        01
                    </p>

                    <div>
                        <h3 className="text-2xl font-light tracking-wide">
                            SHOP THE COLLECTION
                        </h3>

                        <p className="mt-4 max-w-xl leading-7 text-[#665D57]">
                            Discover Adéra designs, thoughtfully made to order for you.
                        </p>

                        <a
                            href="#collection"
                            className="mt-8 inline-block border-b border-[#241F1C] pb-1 text-xs tracking-[0.2em]"
                        >
                            EXPLORE THE COLLECTION
                        </a>
                    </div>

                </div>

            </div>

            <div className="grid grid-cols-[1fr_120px] border-b border-dashed border-[#6E1F2A] py-12">

                <div className="justify-self-end text-right">
                    <h3 className="text-2xl font-light tracking-wide">
                    CREATE YOUR OWN
                    </h3>

                    <p className="mt-4 max-w-xl leading-7 text-[#665D57]">
                    Have a design in mind? Share your inspiration with us and work with Adéra to bring your vision to life.
                    </p>

                    <a
                    href="/custom"
                    className="mt-8 inline-block border-b border-[#241F1C] pb-1 text-xs tracking-[0.2em]"
                    >
                    START A CUSTOM ORDER
                    </a>
                </div>
                
                <p className="mt-1 justify-self-end text-xs tracking-[0.35em] text-[#6E1F2A]">
                    02
                </p>

             </div>
        </section>
    );
}