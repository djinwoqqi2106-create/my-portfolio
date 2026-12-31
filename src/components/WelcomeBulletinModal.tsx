import { Bell, Heart, Pin, Sparkles, X } from 'lucide-react';

interface WelcomeBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WelcomeBulletinModal({ isOpen, onClose }: WelcomeBulletinModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/65 p-4 backdrop-blur-xs animate-modal-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bulletin-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-md flex-col overflow-hidden rounded-[28px] border-4 border-[#eab308] bg-[#fef9c3] p-7 shadow-2xl animate-modal-panel-in text-[#713f12]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Realistic Adhesive Tape at Top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-white/50 border-b border-white/80 shadow-xs backdrop-blur-xs transform -rotate-1" />

        {/* Cute Pin Icon */}
        <div className="absolute top-3 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-md border border-amber-300">
          <Pin className="w-4 h-4 fill-current text-amber-600" />
        </div>

        <div className="flex items-center justify-between pb-3 border-b border-amber-300/60 pt-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-200 text-amber-800">
              <Bell className="w-4 h-4" />
            </span>
            <h3 id="bulletin-modal-title" className="text-base font-extrabold tracking-tight">
              📌 Bảng Tin Nóng Hổi Từ Meo Tổng
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-200/60 hover:bg-amber-200 transition-colors text-amber-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed">
          <p className="font-semibold text-amber-900">
            Chào mừng các sen đã chính thức bước vào Ổ Meo Meo!! 🐾
          </p>
          <p>
            Hôm nay Meo Tổng đã chuẩn bị sẵn rất nhiều hồ sơ cực kỳ đáng yêu, ngọt ngào cũng như hàng loạt bất ngờ đang chờ các sen khám phá.
          </p>
          <p className="italic text-xs bg-white/60 p-3 rounded-xl border border-amber-300/50">
            "Trước khi noti char, mọi người nhớ bấm vào full plot để có trải nghiệm tốt nhất trước khi nhập vai nháa!!"
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between pt-3 border-t border-amber-300/60">
          <span className="font-mono text-xs opacity-80">/ᐠ {'>'} ˕ {'<'}マ ₊˚⊹</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#b65d7d] px-5 text-xs sm:text-sm font-bold text-white shadow-md transition-all hover:bg-[#9e4f6c] hover:scale-105"
          >
            <span>Khám phá ngay</span>
            <Heart className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
}
