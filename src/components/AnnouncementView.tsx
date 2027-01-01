import { useState } from 'react';
import { Cat, Heart, Pin, Sparkles, Bell, X } from 'lucide-react';
import type { CharacterProfile } from '../types/character';

interface AnnouncementViewProps {
  characters: CharacterProfile[];
  onSelectCharacter: (id: string) => void;
  onOpenMoodModal: () => void;
  onOpenQrModal: () => void;
}

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
  color: string;
  pinColor: string;
  doodle: string;
}

export function AnnouncementView({ onOpenMoodModal, onOpenQrModal }: AnnouncementViewProps) {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  const announcements: Announcement[] = [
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
          Luôn cập nhật những thông báo, thông tin mới nhất từ meo meo tới các tình iu (Bấm vào khung thông báo để phóng to đọc rõ hơn nhé!)
        </p>
      </div>

      {/* Sticky Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {announcements.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setSelectedAnnouncement(item)}
            className={`relative rounded-2xl border-2 p-6 sm:p-7 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(0,0,0,0.12)] cursor-pointer overflow-hidden group ${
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
              <h3 className="text-base sm:text-lg font-bold tracking-tight group-hover:underline">
                {item.title} 🔍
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

      {/* Expanded Announcement Modal (Zoomed in on click) */}
      {selectedAnnouncement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/65 p-4 backdrop-blur-xs animate-modal-backdrop-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedAnnouncement(null)}
        >
          <div
            className={`relative flex w-full max-w-lg flex-col overflow-hidden rounded-[28px] border-4 p-8 shadow-2xl animate-modal-panel-in ${selectedAnnouncement.color}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Realistic Adhesive Tape at Top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-white/50 border-b border-white/80 shadow-xs backdrop-blur-xs transform -rotate-1" />

            {/* Cute Pin Icon */}
            <div className="absolute top-3 right-4 flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-md border border-black/10">
              <Pin className={`w-4 h-4 fill-current ${selectedAnnouncement.pinColor}`} />
            </div>

            <div className="flex items-center justify-between pb-4 border-b border-black/10 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/70 shadow-xs">
                  {selectedAnnouncement.date}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                aria-label="Đóng"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 hover:bg-white transition-colors text-[#2e2429] shadow-xs"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                {selectedAnnouncement.title}
              </h3>
              <p className="text-base sm:text-lg leading-relaxed opacity-95">
                {selectedAnnouncement.content}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between pt-4 border-t border-black/10 text-sm font-semibold opacity-90">
              <span className="font-mono">{selectedAnnouncement.doodle}</span>
              <div className="flex items-center gap-2">
                <span>Meo Tổng 🐾</span>
                <Heart className="w-4 h-4 fill-current text-rose-500" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mood Character Recommendation Widget */}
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

      {/* "Tìm bọn tui ở" Section */}
      <section
        id="huong-dan"
        aria-labelledby="guide-heading"
        className="mt-8 rounded-[28px] border-2 border-[#edd3d9] bg-[#fffaf4] p-6 sm:p-8 shadow-[0_12px_35px_rgba(0,0,0,0.06)]"
      >
        <div className="flex flex-col gap-4">
          <h3
            id="guide-heading"
            className="text-lg sm:text-xl font-bold tracking-tight text-[#2e2429]"
          >
            Tìm bọn tui ở
          </h3>

          <ul className="space-y-3 text-sm font-medium text-[#552239]">
            <li>
              <a
                href="https://www.facebook.com/o.luoi.cua.2.con.meo?rdid=s2qgmAou61Ayyfd6&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Ffht8Hnxf%2F#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#b65d7d] hover:underline underline-offset-4 transition-colors"
              >
                <span className="text-xs text-[#7a6b6f]">1.</span>
                <span>Ổ lười của 2 con meo</span>
              </a>
            </li>

            <li>
              <a
                href="https://ngl.link/2conmeobeovaom/pix"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#b65d7d] hover:underline underline-offset-4 transition-colors"
              >
                <span className="text-xs text-[#7a6b6f]">2.</span>
                <span>Bài đăng ẩn danh</span>
              </a>
            </li>

            <li>
              <button
                type="button"
                onClick={onOpenQrModal}
                className="inline-flex items-center gap-2 text-left hover:text-[#b65d7d] hover:underline underline-offset-4 transition-colors focus-visible:outline-none"
              >
                <span className="text-xs text-[#7a6b6f]">3.</span>
                <span>gửi hạt mèo ở đâyy</span>
              </button>
            </li>

            <li>
              <a
                href="https://www.messenger.com/cm/5cWvRppHOF42U4BC/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#b65d7d] hover:underline underline-offset-4 transition-colors"
              >
                <span className="text-xs text-[#7a6b6f]">4.</span>
                <span>Chat chít với bọn tui ở</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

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
