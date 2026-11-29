export default function BrandStory() {
    return (
        <section className="bg-[#6E1F2A] px-10 py-28 text-center text-[#F7F4EF]">
            <p className="text-xs tracking-[0.35em] text-[#D8C7BE]">
                THE ADÉRA STORY
            </p>

            <h2 className="mx-auto mt-8 max-w-3xl text-4xl font-light leading-[1.25] tracking-wide">
                Designed from vision.
                <br />
                Made with intention.
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#E8DDD7]">
                Adéra was created from a single frustration: finding beautiful, custom-made clothing from Nigerian
                designers should not feel out of reach for customers internationally.
            </p>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#E8DDD7]">
                We wanted to make that process feel closer, easier, and more personal. A place where inspiration
                can become something made just for you, while still supporting the craftsmanship behind every piece.
            </p>

            <a href="/our-story" 
            className="mt-10 inline-block border-b border-[#F7F4EF] pb-1 text-sm tracking-[0.2em] transition-opacity hover:opacity-60">
                READ OUR STORY
            </a>
        </section>
    );
}