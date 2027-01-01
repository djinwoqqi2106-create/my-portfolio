import { useState } from 'react';
import { Heart, PawPrint, BookOpen, Camera, Music } from 'lucide-react';

interface WelcomePageProps {
  onEnter: () => void;
}

interface FloatingEffect {
  id: number;
  x: number;
  y: number;
  type: 'paw' | 'music';
  color: string;
}

export function WelcomePage({ onEnter }: WelcomePageProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [floatingEffects, setFloatingEffects] = useState<FloatingEffect[]>([]);

  const handleOpenClick = () => {
    setIsOpening(true);
    try {
      const audioEl = document.querySelector('audio');
      if (audioEl) {
        audioEl.play().catch(() => {});
      }
    } catch {
      // ignore
    }
    setTimeout(() => {
      onEnter();
    }, 720);
  };

  const handleCameraButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget.parentElement?.getBoundingClientRect() || rect;
    
    const originX = rect.left - parentRect.left + rect.width / 2;
    const originY = rect.top - parentRect.top + rect.height / 2;

    const newItems: FloatingEffect[] = Array.from({ length: 6 }).map((_, idx) => ({
      id: Date.now() + idx,
      x: originX + (Math.random() * 60 - 30),
      y: originY + (Math.random() * 20 - 10),
      type: Math.random() > 0.5 ? 'paw' : 'music',
      color: ['#f472b6', '#fb7185', '#c084fc', '#60a5fa', '#f43f5e'][Math.floor(Math.random() * 5)],
    }));

    setFloatingEffects((prev) => [...prev, ...newItems]);

    setTimeout(() => {
      setFloatingEffects((prev) =>
        prev.filter((item) => !newItems.some((n) => n.id === item.id))
      );
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#f4ece6] px-4 py-6 overflow-hidden perspective-[1200px]"
    >
      {/* Decorative background glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#fce4ec]/60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#e0f2fe]/70 blur-3xl pointer-events-none" />

      {/* Diary Book Cover Container with 3D Book Page Flip Animation */}
      <div
        className={`relative w-full max-w-2xl rounded-[36px] border-[4px] border-[#8a5a6d] bg-[#fffaf4]/90 backdrop-blur-md shadow-[0_25px_70px_rgba(85,34,57,0.25)] flex flex-col overflow-hidden ${
          isOpening ? 'animate-book-open' : 'transition-transform duration-300'
        }`}
      >
        
        {/* Left Diary Spine / Binding Effect */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-[#734455] via-[#8a5a6d] to-[#633847] flex flex-col justify-around items-center py-6 shadow-inner z-20 border-r-2 border-[#542d3a]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="w-4 sm:w-6 h-2.5 rounded-full bg-[#462330] shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] border border-[#8a5a6d]"
            />
          ))}
        </div>

        {/* Main Content Area inside Diary Cover */}
        <div className="relative pl-8 sm:pl-14 pr-6 sm:pr-10 py-8 sm:py-10 flex flex-col items-center text-center">
          
          {/* Top Badge */}
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#fff1f7] text-[#86405e] border border-[#edd3d9] shadow-xs mb-5">
            <PawPrint className="w-3.5 h-3.5 text-[#b65d7d]" />
            <span>Lưu trữ ký ức đẹp nhất</span>
          </div>

          {/* Scenery Illustration Box */}
          <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden border-2 border-[#edd3d9] shadow-inner mb-6 bg-gradient-to-b from-[#e0f2fe] via-[#f3e8ff] to-[#fce7f3]">
            
            {/* Floating cherry blossom petals animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
              <div className="absolute w-3 h-3 bg-[#ffb7c5] rounded-full opacity-80 animate-sakura-fall-1" style={{ left: '15%', top: '-10%' }} />
              <div className="absolute w-2.5 h-2.5 bg-[#ffc0cb] rounded-full opacity-75 animate-sakura-fall-2" style={{ left: '45%', top: '-15%' }} />
              <div className="absolute w-3.5 h-3.5 bg-[#ffb7c5] rounded-full opacity-85 animate-sakura-fall-3" style={{ left: '75%', top: '-12%' }} />
              <div className="absolute w-2.5 h-2.5 bg-[#ffc0cb] rounded-full opacity-80 animate-sakura-fall-1" style={{ left: '88%', top: '-8%' }} />
            </div>

            {/* SVG Landscape Illustration */}
            <svg
              className="absolute inset-0 w-full h-full object-cover"
              viewBox="0 0 600 300"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Sun / Soft Glow */}
              <circle cx="120" cy="85" r="32" fill="#fef08a" opacity="0.65" />

              {/* Rolling Hills / Grass */}
              <path d="M0 235C150 205 350 255 600 215V300H0V235Z" fill="#bbf7d0" opacity="0.75" />
              <path d="M0 255C200 225 400 265 600 235V300H0V255Z" fill="#86efac" opacity="0.65" />

              {/* Cherry Blossom Tree Trunk & Branches */}
              <path
                d="M475 300V175C475 145 465 115 435 85C405 55 365 45 325 40C365 65 375 85 365 115C355 75 315 65 285 75C335 95 345 125 335 155C375 125 415 125 445 175V300H475Z"
                fill="#6d3a2c"
              />

              {/* Blooming Cherry Blossom Flowers */}
              <circle cx="435" cy="75" r="40" fill="#f472b6" opacity="0.88" />
              <circle cx="385" cy="55" r="44" fill="#fb7185" opacity="0.82" />
              <circle cx="325" cy="45" r="38" fill="#f472b6" opacity="0.92" />
              <circle cx="275" cy="70" r="34" fill="#fda4af" opacity="0.88" />
              <circle cx="365" cy="95" r="36" fill="#f472b6" opacity="0.88" />
              <circle cx="425" cy="120" r="40" fill="#fb7185" opacity="0.84" />
              <circle cx="295" cy="110" r="30" fill="#fda4af" opacity="0.9" />

              {/* Two Cats sitting together */}
              <g transform="translate(395, 212)">
                <ellipse cx="20" cy="30" rx="16" ry="14" fill="#fed7aa" />
                <circle cx="20" cy="14" r="11" fill="#fed7aa" />
                <polygon points="11,8 15,2 18,10" fill="#fb923c" />
                <polygon points="22,10 25,2 29,8" fill="#fb923c" />
                <path d="M34 35C42 35 46 28 44 22" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" fill="none" />
              </g>

              <g transform="translate(428, 215)">
                <ellipse cx="14" cy="27" rx="11" ry="15" fill="#475569" />
                <circle cx="14" cy="13" r="9" fill="#475569" />
                <polygon points="7,8 10,1 13,7" fill="#334155" />
                <polygon points="15,7 18,1 21,8" fill="#334155" />
                <path d="M4 33C-4 35 -6 28 -3 22" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </g>
            </svg>

            {/* Round Camera Button */}
            <button
              type="button"
              onClick={handleCameraButtonClick}
              className="absolute bottom-3 left-3 w-12 h-12 rounded-full bg-white/95 hover:bg-white backdrop-blur-xs text-[#b65d7d] shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer z-20 border border-[#edd3d9]"
              title="Bấm để chụp khoảnh khắc dễ thương!"
            >
              <Camera className="w-5 h-5" />
            </button>

            {/* Floating effect items emerging from camera button */}
            {floatingEffects.map((item) => (
              <span
                key={item.id}
                className="absolute pointer-events-none z-30 animate-float-effect"
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  color: item.color,
                }}
              >
                {item.type === 'paw' ? (
                  <PawPrint className="w-6 h-6 fill-current drop-shadow-md" />
                ) : (
                  <Music className="w-6 h-6 fill-current drop-shadow-md" />
                )}
              </span>
            ))}
          </div>

          {/* Centered Title with Color-shifting Gradient Animation */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight font-display bg-gradient-to-r from-[#d946ef] via-[#ec4899] to-[#f43f5e] bg-clip-text text-transparent animate-gradient-text drop-shadow-xs mb-2 text-center">
            Nhật ký mèo béo & mèo ốm
          </h1>

          {/* Centered Subtitle */}
          <p className="text-xs sm:text-sm font-medium text-[#7a6b6f] text-center max-w-md mx-auto leading-relaxed mb-6">
            Nơi cất giấu chuyện tình bí mật của riêng đôi ta (*ᴗ͈ˬᴗ͈)ꕤ*.ﾟ
          </p>

          {/* Open Diary Button */}
          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpening}
            className="group relative inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[240px] h-13 rounded-2xl bg-gradient-to-r from-[#ec4899] to-[#f43f5e] px-8 text-base font-bold text-white shadow-[0_8px_25px_rgba(236,72,153,0.4)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_12px_32px_rgba(236,72,153,0.5)] hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-4 focus:ring-[#f43f5e]/40 cursor-pointer"
          >
            <BookOpen className="w-5 h-5" />
            <span>XEM NHẬT KÍ</span>
            <Heart className="w-4 h-4 fill-current transition-transform duration-300 group-hover:scale-125" />
          </button>

        </div>
      </div>
    </div>
  );
}
