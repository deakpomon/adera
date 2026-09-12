export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-10 py-6 relative z-20">
            <div className="text-2xl font-semibold tracking-[0.2em]">
                adéra
            </div>

            <div className="flex gap-8 text-sm tracking-wide">
                <a href="#">NEW IN</a>
                <a href="#">SHOP</a>
                <a href="#">DRESSES</a>
                <a href="#">OUR STORY</a>
            </div>

            <div className="flex gap-5 text-lg">
                <button>♡</button>
                <button>◯</button>
            </div>
        </nav>
    );
}