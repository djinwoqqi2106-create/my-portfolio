import { Cat, Heart, Pin, Sparkles, Bell } from 'lucide-react';
import type { CharacterProfile } from '../types/character';

interface AnnouncementViewProps {
  characters: CharacterProfile[];
  onSelectCharacter: (id: string) => void;
  onOpenMoodModal: () => void;
}

export function AnnouncementView({ onOpenMoodModal }: AnnouncementViewProps) {
  const announcements = [
    {
      id: 1,
      title: '🐾 Thông báo khẩn từ Meo Tổng',
      content:
        'Chào mừng mọi người đã mở ra thế giới tình iu của Ta và Meo!! Chúc mọi người sẽ có những trải nghiệm thú vị trong suốt hành trìnhh',
      date: 'Hôm nay',
      color: 'bg-[#fef9c3] border-[#fde047] text-[#713f12]', // Yellow sticky note
      pinColor: 'text-amber-600',
      doodle: '/ᐠ > ˕ <マ ₊˚⊹',
    },
    {
      id: 2,
      title: '💌 Góc tâm sự & Cập nhật',
      content:
        'Toàn bộ hình ảnh bọn mình sẽ lấy từ nguồn Pinterest và xhs ! Bọn mình sẽ cố gắng tìm lại id tên người đăng và ghi cre vào 🤍',
      date: 'Gần đây',
      color: 'bg-[#fce7f3] border-[#fbcfe8] text-[#831843]', // Pink sticky note
      pinColor: 'text-rose-600',
      doodle: '🐾 ྀི',
    },
    {
      id: 3,
      title: '💛 Quỹ Hạt Mèo MoMo',
      content:
        'Cảm ơn các sen đã chung tay góp quỹ gửi hạt thơm ngon cho mấy chú mèo béo và mèo ốm. Mọi đóng góp đều là nguồn động lực to lớn cho đội ngũ phục vụ meo meo! 🐾',
      date: 'Thông báo chung',
      color: 'bg-[#e0f2fe] border-[#bae6fd] text-[#0369a1]', // Blue sticky note
      pinColor: 'text-sky-600',
      doodle: '🐟 ˚. 🐾',
    },
    {
      id: 4,
      title: '📢 Lưu ý trải nghiệm',
      content:
        'Những tin nhắn mở đầu của các char đều được bọn mình chắt lọc từ plot gốc nên sẽ chỉ mang tính tóm tắt, trước khi tương tác để có được trải nghiệm cảm xúc chân thực nhất mọi người nên bấm xem full plot mình đã gắn link để hiểu rõ cốt truyện nhee',
      date: 'Quan trọng',
      color: 'bg-[#f0fdf4] border-[#bbf7d0] text-[#166534]', // Green sticky note
      pinColor: 'text-emerald-600',
      doodle: '🌿 𐔌՞ ܸ.ˬ.ܸ՞𐦯',
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl py-8 sm:py-12 px-4 sm:px-6 animate-profile-content">
      {/* Header Banner */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fff1f7] text-[#86405e] border border-[#edd3d9] text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
          <Bell className="w-3.5 h-3.5 text-[#b65d7d]" />
          <span>Bản tin chính thức</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2e2429] font-display flex items-center justify-center gap-2">
          <span>Thông báo từ Meo Tổng</span>
          <Cat className="w-7 h-7 text-[#b65d7d]" />
        </h2>
        <p className="mt-2 text-sm text-[#7a6b6f] max-w-lg mx-auto">
          Luôn cập nhật những thông báo, thông tin mới nhất từ meo meo tới các tình iu
        </p>
      </div>

      {/* Sticky Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {announcements.map((item, idx) => (
          <div
            key={item.id}
            className={`relative rounded-2xl border-2 p-6 sm:p-7 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(0,0,0,0.12)] overflow-hidden ${
              item.color
            } ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
          >
            {/* Realistic Adhesive Tape at Top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-white/40 border-b border-white/60 shadow-xs backdrop-blur-xs transform -rotate-1" />

            {/* Cute Pin Icon */}
            <div className="absolute top-2 right-3 flex items-center justify-center w-7 h-7 rounded-full bg-white/80 shadow-xs border border-black/10">
              <Pin className={`w-3.5 h-3.5 fill-current ${item.pinColor}`} />
            </div>

            <div className="flex items-center justify-between mb-3 pt-3 border-b border-black/10 pb-2">
              <h3 className="text-base sm:text-lg font-bold tracking-tight">
                {item.title}
              </h3>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/70 shadow-xs">
                {item.date}
              </span>
            </div>

            <p className="text-sm sm:text-base leading-relaxed opacity-95">
              {item.content}
            </p>

            <div className="mt-5 flex items-center justify-between text-xs font-semibold opacity-90">
              <span className="text-xs italic opacity-85 font-mono">{item.doodle}</span>
              <div className="flex items-center gap-1.5">
                <span>Meo Tổng 🐾</span>
                <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
              </div>
            </div>

            {/* Folded corner note effect */}
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-black/10 transform translate-x-3 translate-y-3 rotate-45 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Mood Character Recommendation Widget (Replacing Character of the Day) */}
      <div className="mt-12 rounded-[28px] border-2 border-[#edd3d9] bg-[#fffaf4] p-6 sm:p-8 shadow-[0_12px_35px_rgba(0,0,0,0.06)] relative overflow-hidden text-center">
        {/* Decorative background sparkles */}
        <div className="absolute top-3 right-4 text-pink-300 opacity-60 pointer-events-none animate-pulse">✨</div>
        <div className="absolute bottom-4 left-4 text-pink-300 opacity-60 pointer-events-none animate-bounce">💖</div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#fff1f7] text-[#86405e] border border-[#edd3d9] text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#b65d7d]" />
          <span>Gợi ý nhân vật hôm nay</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#2e2429] font-display">
          🐾 Hôm nay meo thế nào?
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[#7a6b6f] max-w-md mx-auto">
          "Một nhân vật dành riêng cho tâm trạng hôm nay của meo!" Hãy bấm vào nút bên dưới để chọn tâm trạng và nhận gợi ý ngẫu nhiên nhé.
        </p>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onOpenMoodModal}
            className="group relative inline-flex items-center gap-2.5 rounded-2xl bg-[#b65d7d] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-all hover:bg-[#9e4f6c] hover:scale-105 focus-visible:outline-none"
          >
            <Sparkles className="w-5 h-5 text-amber-200 animate-spin" />
            <span>🐾 GỢI Ý NHÂN VẬT HÔM NAY</span>
          </button>
        </div>
      </div>

      {/* Cute Bottom Banner */}
      <div className="mt-6 rounded-2xl border border-[#edd3d9] bg-[#fffaf4] p-6 text-center shadow-sm flex flex-col items-center">
        <Sparkles className="w-6 h-6 text-[#b65d7d] mb-2" />
        <p className="text-sm font-semibold text-[#552239]">
          Cảm ơn các sen đã luôn đồng hành cùng Ổ Meo Meo & chúc các sen chọn được chân ái ưng ý nhất! ✨
        </p>
      </div>
    </div>
  );
}
