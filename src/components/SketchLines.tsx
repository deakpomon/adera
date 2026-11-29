export default function SketchLines() {
    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-40">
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
                className="absolute left-[-80px] top-[12%] w-[350px]"
                viewBox="0 0 400 200"
            >
                <path
                    d="M0 150 C100 20, 220 20, 300 100 C350 150, 270 190, 230 130"
                    fill="none"
                    stroke="#6E1F2A"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    opacity="0.55"
                />
            </svg>
            <svg
                className="absolute right-[-40px] top-[38%] w-[220px]"
                viewBox="0 0 250 250"
            >
                <path
                    d="M200 0 C80 60, 60 190, 160 210 C230 220, 240 130, 175 110"
                    fill="none"
                    stroke="#6E1F2A"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                    opacity="0.45"
                />
            </svg>
            <svg
                className="absolute left-[8%] top-[62%] w-[260px]"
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
                className="absolute right-[12%] top-[82%] w-[300px]"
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
        </div>
    );
}