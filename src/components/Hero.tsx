import Image from "next/image";
export default function Hero() {
    return (
        <section className="flex flex-col items-center text-center px-10 gap-10 relative min-h-screen w-full  bg-[#F7F4EF] pt-20">
            <div className="relative z-10">
                <p className="mb-5 text-sm tracking-[0.35em]">
                    THE DEBUT COLLECTION
                </p>

                <Image src="/images/hero/Untitled design.png" alt="Adéra" width={2000} height={2000} className="w-[800px] max-w-[90vw] h-auto" />

                <p className="pt-5 mb-5 text-sm tracking-[0.2em]">
                    YOUR VISION, MADE TO WEAR.
                </p>

                <button className="mt-10 bg-[#6E1F2A] px-10 py-4 text-sm tracking-[0.2em] text-white transition hover:bg-[#541720]">
                    SHOP THE COLLECTION
                </button>
            </div>

            <Image src="/images/hero/just-dress.png" alt="Adéra" width={2000} height={2000} className="absolute right-[-95px] bottom-[125px] h-[80vh] w-auto object-contain"/>
            <Image src="/images/hero/single-back.png" alt="Adéra" width={2000} height={2000} className="absolute left-[-95px] bottom-[80px] h-[80vh] w-auto object-contain"/>
            <svg
                className="absolute left-[-1px] top-[-120px] w-[500px] h-[300px] pointer-events-none"
                viewBox="0 0 650 380"
                fill="none"
            >
                <path
                    d="
                    M -20 360
                    C 80 220, 210 160, 310 220
                    C 370 260, 330 330, 285 310
                    C 240 290, 285 240, 350 240
                    C 500 240, 560 170, 620 -20
                    "
                    stroke="#6E1F2A"
                    strokeWidth="1.2"
                    strokeDasharray="5 7"
                    fill="none"
                />
            </svg>
            <svg
                className="absolute right-[100px] top-[-100px] w-[340px] h-[240px] pointer-events-none"
                viewBox="0 0 420 300"
                fill="none"
            >
                <path
                    d="
                    M 420 -20
                    C 310 20, 220 60, 180 130
                    C 140 200, 180 240, 220 190
                    C 260 140, 250 70, 300 -20
                    "
                    stroke="#6E1F2A"
                    strokeWidth="1.2"
                    strokeDasharray="5 7"
                    fill="none"
                />
            </svg>
            <svg
                className="absolute left-[-40px] bottom-[60px] w-[220px] h-[140px] pointer-events-none"
                viewBox="0 0 220 140"
                fill="none"
            >
                <path
                    d="
                    M -10 100
                    C 40 40, 120 20, 150 70
                    C 175 110, 120 130, 95 100
                    "
                    stroke="#6E1F2A"
                    strokeWidth="1.2"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                    fill="none"
                />
             </svg>
            <svg
                className="absolute right-[-20px] top-[360px] w-[200px] h-[140px] pointer-events-none"
                viewBox="0 0 180 120"
                fill="none"
            >
                <path
                    d="
                    M 180 20
                    C 120 10, 70 40, 80 85
                    C 90 120, 140 110, 155 70
                    "
                    stroke="#6E1F2A"
                    strokeWidth="1.2"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                    fill="none"
                />
            </svg>
            
        </section>
        
    );
}   