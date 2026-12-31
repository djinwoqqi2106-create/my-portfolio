import { useState } from 'react';
import { Cat, RefreshCw, Sparkles, X } from 'lucide-react';
import type { CharacterProfile } from '../types/character';

interface MoodCharacterModalProps {
  isOpen: boolean;
  onClose: () => void;
  characters: CharacterProfile[];
  onSelectCharacter: (id: string) => void;
}

const SAD_COMFORT_MESSAGES = [
  "Ôm cái nè... Hôm nay mệt mỏi thì cứ dựa vào meo nhé, có tụi mình ở đây rồi. Đừng lo lắng nha 🥺💕",
  "Ai làm bé buồn đó? Lại đây meo thương, ôm chặt một cái cho vơi đi tủi thân nha 🌧️✨",
  "Hôm nay lòng có chút chạnh lòng thì cũng đừng quên là luôn có mấy chiếc crush ở đây sẵn sàng cưng chiều bạn nà 🐾💖",
  "Thương thương... Cứ thả lỏng tâm trạng đi nha, hít một hơi thật sâu rồi để meo tìm cho bạn một chân ái ngọt ngào sưởi ấm trái tim nha 🥺🧸",
];

const HAPPY_COMFORT_MESSAGES = [
  "Tuyệt vời quá! Tâm trạng đang vui thế này thì phải tìm một anh người yêu thật đáng yêu hoặc siêu tinh cơ để cưng chiều meo hơn nữa chứ nhỉ 🐱✨",
  "Ui chu choa, hôm nay tâm trạng phơi phới thế cơ à! Đi tìm ngay một chiếc chồng siêu cấp đáng yêu để cùng nhau quậy tung trời nào 🌸🚀",
  "Năng lượng tích cực ngập tràn! Để xem hôm nay chàng trai nào may mắn lọt vào mắt xanh của meo nha 🌷💖",
];

export function MoodCharacterModal({
  isOpen,
  onClose,
  characters,
  onSelectCharacter,
}: MoodCharacterModalProps) {
  const [mood, setMood] = useState<'sad' | 'happy' | null>(null);
  const [suggestedCharacter, setSuggestedCharacter] = useState<CharacterProfile | null>(null);
  const [comfortMessage, setComfortMessage] = useState<string>('');

  if (!isOpen) return null;

  const handleSelectMood = (selectedMood: 'sad' | 'happy') => {
    setMood(selectedMood);
    const pool = characters.filter((c) => {
      const cats = Array.isArray(c.category) ? c.category : [c.category];
      if (selectedMood === 'sad') {
        return cats.some((cat) => ['Ngược', 'Trung Quốc', 'Việt Nam', 'Không danh phận'].includes(cat));
      } else {
        return cats.some((cat) => ['Ngọt', 'Học đường', 'Hồng hài nhi', 'Boy phố', 'Người yêu cũ'].includes(cat));
      }
    });

    const activePool = pool.length > 0 ? pool : characters;
    const randomChar = activePool[Math.floor(Math.random() * activePool.length)];
    setSuggestedCharacter(randomChar || null);

    const messages = selectedMood === 'sad' ? SAD_COMFORT_MESSAGES : HAPPY_COMFORT_MESSAGES;
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setComfortMessage(randomMsg);
  };

  const handlePickAnother = () => {
    const pool = characters.filter((c) => {
      const cats = Array.isArray(c.category) ? c.category : [c.category];
      if (mood === 'sad') {
        return cats.some((cat) => ['Ngược', 'Trung Quốc', 'Việt Nam', 'Không danh phận'].includes(cat));
      } else if (mood === 'happy') {
        return cats.some((cat) => ['Ngọt', 'Học đường', 'Hồng hài nhi', 'Boy phố', 'Người yêu cũ'].includes(cat));
      }
      return true;
    });

    const activePool = pool.length > 0 ? pool : characters;
    if (activePool.length === 0) return;

    let randomChar;
    do {
      randomChar = activePool[Math.floor(Math.random() * activePool.length)];
    } while (activePool.length > 1 && randomChar?.id === suggestedCharacter?.id);

    setSuggestedCharacter(randomChar || activePool[0]);
  };

  const handleResetMood = () => {
    setMood(null);
    setSuggestedCharacter(null);
    setComfortMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/60 p-4 backdrop-blur-xs animate-modal-backdrop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mood-modal-title"
      onClick={() => {
        onClose();
        handleResetMood();
      }}
    >
      <div
        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-[28px] border border-[#edd3d9] bg-[#fffaf4] p-6 sm:p-7 shadow-2xl animate-modal-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#edd3d9]">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f7] text-[#86405e] border border-[#edd3d9]">
              <Cat className="h-5 w-5" />
            </span>
            <h3 id="mood-modal-title" className="text-base sm:text-lg font-bold text-[#552239]">
              🐾 Hôm nay meo thế nào?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              handleResetMood();
            }}
            aria-label="Đóng"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#7a6b6f] transition-colors hover:bg-[#eee8e6] hover:text-[#2e2429]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        {!mood ? (
          <div className="py-8 text-center">
            <p className="text-lg sm:text-xl font-bold text-[#2e2429]">
              "Hôm nay meo thế nào?"
            </p>
            <p className="mt-2 text-sm text-[#7a6b6f]">
              Chọn tâm trạng của bạn để tụi mình gợi ý ngẫu nhiên một nhân vật phù hợp nhất nhé!
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleSelectMood('sad')}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border-2 border-[#edd3d9] bg-[#fff1f7]/60 p-5 text-center transition-all hover:border-[#b65d7d] hover:bg-[#fff1f7] hover:shadow-md focus:outline-none"
              >
                <span className="text-3xl">🥺</span>
                <span className="text-sm font-semibold text-[#552239] group-hover:text-[#86405e]">
                  "có hơi buồn một tí..."
                </span>
                <span className="text-xs text-[#7a6b6f]">Cần được an ủi, ôm nhẹ</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectMood('happy')}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border-2 border-[#edd3d9] bg-[#fffaf4] p-5 text-center transition-all hover:border-[#b65d7d] hover:bg-[#fff1f7] hover:shadow-md focus:outline-none"
              >
                <span className="text-3xl">🐱</span>
                <span className="text-sm font-semibold text-[#552239] group-hover:text-[#86405e]">
                  "hiện tâm trạng đang thoải mái {'>'}&lt;"
                </span>
                <span className="text-xs text-[#7a6b6f]">Sẵn sàng quậy và ngọt ngào</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="py-5">
            {/* Comfort / Joyful response box with dynamic message */}
            <div className="rounded-2xl bg-[#fff1f7] p-4 border border-[#edd3d9] text-sm text-[#552239]">
              <p className="leading-relaxed font-medium">
                {comfortMessage}
              </p>
            </div>

            {/* Suggested Character Card Preview */}
            {suggestedCharacter && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#edd3d9] bg-[#fffaf4] shadow-sm">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eee8e6]">
                  {suggestedCharacter.image ? (
                    <img
                      src={suggestedCharacter.image}
                      alt={suggestedCharacter.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`h-full w-full bg-gradient-to-br ${suggestedCharacter.fallbackGradient} flex items-center justify-center`}
                    >
                      <span className="text-3xl font-bold text-white drop-shadow-md">
                        {suggestedCharacter.characterName.slice(0, 2)}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2e2429]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <div>
                      <span className="inline-block rounded-lg bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-xs font-medium">
                        {Array.isArray(suggestedCharacter.category)
                          ? suggestedCharacter.category.join(', ')
                          : suggestedCharacter.category}
                      </span>
                      <h4 className="mt-1 text-base font-bold drop-shadow-sm">
                        {suggestedCharacter.characterName} — {suggestedCharacter.name}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <p className="line-clamp-2 text-xs sm:text-sm text-[#7a6b6f] italic">
                    "{suggestedCharacter.openingMessage}"
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-[#edd3d9]">
                    <button
                      type="button"
                      onClick={handleResetMood}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a6b6f] hover:text-[#2e2429] transition-colors"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Chọn lại tâm trạng</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePickAnother}
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#edd3d9] bg-[#eee8e6] px-3 text-xs font-semibold text-[#552239] transition-colors hover:bg-[#e4dbd8]"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#b65d7d]" />
                        <span>Đổi ngẫu nhiên</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectCharacter(suggestedCharacter.id);
                          onClose();
                          handleResetMood();
                        }}
                        className="inline-flex h-9 items-center rounded-xl bg-[#b65d7d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9e4f6c]"
                      >
                        Trải nghiệm ngay
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
