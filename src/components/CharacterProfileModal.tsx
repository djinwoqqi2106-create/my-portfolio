import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { CharacterProfile } from '../types/character';

interface CharacterProfileModalProps {
  character: CharacterProfile | null;
  totalCount: number;
  currentIndex: number;
  isFavorite: boolean;
  isSelected: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleFavorite: (id: string) => void;
  onChooseCharacter: (character: CharacterProfile) => void;
  onDeleteCustom?: (id: string) => void;
}

const CLOSE_DURATION_MS = 180;

const SOFT_PINK_IDS = new Set([
  'akhmiran',
  'ta-lam-xuyen',
  'co-han-chau',
  'giang-chuoc',
  'dang-nguyen-bao-khang',
  'hua-chieu',
  'tan-du-tham',
  'luc-minh-phong',
  'nghiem-gia-khiem',
  'to-nhat-kien',
  'thuong-tan',
  'vuong-hanh-minh',
  'cao-dinh-triet',
  'tham-hoai',
  'luc-tri',
  'do-gia-lam',
  'trinh-duy-tung',
  'dang-hoang-minh-quan',
  'vu-tuan-anh',
  'tong-hai-dang',
  'nguyen-le-duy-bao',
  'le-quoc-hai-anh',
]);

export function CharacterProfileModal({
  character,
  totalCount,
  currentIndex,
  isFavorite,
  isSelected,
  onClose,
  onPrev,
  onNext,
  onToggleFavorite,
  onChooseCharacter,
  onDeleteCustom,
}: CharacterProfileModalProps) {
  const [renderedCharacter, setRenderedCharacter] = useState<CharacterProfile | null>(
    character
  );
  const [isClosing, setIsClosing] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [heartPulseKey, setHeartPulseKey] = useState(0);
  const isSoftPink = renderedCharacter ? SOFT_PINK_IDS.has(renderedCharacter.id) : false;

  // Manage smooth enter & exit lifecycle
  useEffect(() => {
    if (character) {
      setRenderedCharacter(character);
      setIsClosing(false);
      return;
    }

    if (renderedCharacter) {
      setIsClosing(true);
      const timer = window.setTimeout(() => {
        setRenderedCharacter(null);
        setIsClosing(false);
      }, CLOSE_DURATION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [character, renderedCharacter]);

  useEffect(() => {
    setImageError(false);
  }, [renderedCharacter?.id]);

  useEffect(() => {
    if (!character) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && totalCount > 1) {
        onPrev();
      } else if (event.key === 'ArrowRight' && totalCount > 1) {
        onNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [character, totalCount, onClose, onPrev, onNext]);

  if (!renderedCharacter) return null;

  const handleFavoriteClick = () => {
    setHeartPulseKey((prev) => prev + 1);
    onToggleFavorite(renderedCharacter.id);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/55 p-3 sm:p-6 backdrop-blur-xs ${
        isClosing ? 'animate-modal-backdrop-out' : 'animate-modal-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-[#edd3d9] bg-[#fffaf4] shadow-[0_24px_60px_rgba(46,36,41,0.28)] ${
          isClosing ? 'animate-modal-panel-out' : 'animate-modal-panel-in'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Utility Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#edd3d9] bg-[#f8f2f0]/80 px-5 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#7a6b6f]">
            <span className="font-semibold text-[#86405e]">Hồ sơ nhân vật</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {Math.max(0, currentIndex) + 1} / {totalCount}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {totalCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Xem hồ sơ trước"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-[#552239] transition-colors hover:bg-[#edd3d9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Xem hồ sơ kế tiếp"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-[#552239] transition-colors hover:bg-[#edd3d9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng hồ sơ"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#552239] transition-colors hover:bg-[#edd3d9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Book-Spread Content Area */}
        <div
          key={renderedCharacter.id}
          className="animate-profile-content grid flex-1 overflow-y-auto lg:grid-cols-12 lg:items-stretch"
        >
          {/* Left Column: Character Portrait */}
          <div className="relative aspect-[4/3] w-full bg-[#f3edeb] lg:col-span-5 lg:aspect-auto lg:h-full">
            {renderedCharacter.image && !imageError ? (
              <img
                src={renderedCharacter.image}
                alt={`Chân dung nhân vật ${renderedCharacter.characterName}`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div
                className={`flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br ${renderedCharacter.fallbackGradient} p-8 text-center`}
              >
                <Sparkles className="mb-3 h-8 w-8 text-[#9e6879]/75" aria-hidden="true" />
                <p className="font-display text-2xl font-extrabold text-[#552239]">
                  {renderedCharacter.characterName}
                </p>
                <p className="mt-1 text-sm text-[#86405e]">{renderedCharacter.category}</p>
              </div>
            )}
          </div>

          {/* Right Column: Profile Details (Tên nhân vật & Tin nhắn mở đầu) */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              {/* Quiet Unboxed Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#7a6b6f]">
                <span className="font-semibold text-[#86405e]">
                  {Array.isArray(renderedCharacter.category)
                    ? renderedCharacter.category.join(' · ')
                    : renderedCharacter.category}
                </span>
                {renderedCharacter.mood && (
                  <>
                    <span aria-hidden="true" className="text-[#a09397]">·</span>
                    <span className="text-[#8e8084] font-normal text-[11px]">{renderedCharacter.mood}</span>
                  </>
                )}
                {renderedCharacter.isCustom && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Hồ sơ tự tạo</span>
                  </>
                )}
              </div>

              {/* Tên nhân vật (Bỏ phần tên hồ sơ đi theo yêu cầu) */}
              <div className="border-b border-[#edd3d9] pb-5">
                <p className="text-xs font-medium text-[#7a6b6f]">Tên nhân vật</p>
                <h2
                  id="profile-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-black leading-snug tracking-tight text-[#b65d7d]"
                >
                  {renderedCharacter.characterName}
                </h2>
                {renderedCharacter.subTitle && (
                  <p className="mt-1.5 text-xs font-medium text-[#86405e]/80 italic">
                    {renderedCharacter.subTitle}
                  </p>
                )}
              </div>

              {/* Tin nhắn mở đầu với nút "plot" liên kết Facebook */}
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#552239]">
                    Tin nhắn mở đầu
                  </p>
                  {renderedCharacter.plotUrl && (
                    <a
                      href={renderedCharacter.plotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#edd3d9] bg-[#f8f2f0] px-3.5 py-1.5 text-xs font-semibold text-[#86405e] transition-colors hover:border-[#c58297] hover:bg-[#fff1f7] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
                    >
                      <span>plot</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="diary-lined-note rounded-2xl border border-[#edd3d9] px-5 py-4 text-[0.95rem] leading-[1.85] text-[#2e2429] whitespace-pre-line">
                  {renderedCharacter.openingMessage}
                </div>
              </div>

              {/* Short Bio / Note */}
              {renderedCharacter.shortBio && (
                <div>
                  <p className="text-xs font-medium text-[#7a6b6f]">note</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5e5155] whitespace-pre-line">
                    {renderedCharacter.shortBio}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#edd3d9] pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFavoriteClick}
                  aria-pressed={isFavorite}
                  className={`inline-flex h-10 items-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297] ${
                    isFavorite
                      ? 'border-[#c58297] bg-[#fff1f7] text-[#86405e]'
                      : 'border-[#dfdad8] bg-white text-[#552239] hover:border-[#c58297]'
                  }`}
                >
                  <Heart
                    key={heartPulseKey}
                    className={`h-4 w-4 ${isFavorite ? 'fill-current text-[#c55a7e]' : ''} ${
                      heartPulseKey > 0 ? 'animate-heart-pop' : ''
                    }`}
                  />
                  <span>{isFavorite ? 'Đã yêu thích' : 'Yêu thích'}</span>
                </button>

                {renderedCharacter.isCustom && onDeleteCustom && (
                  <button
                    type="button"
                    onClick={() => onDeleteCustom(renderedCharacter.id)}
                    aria-label="Xóa hồ sơ tự tạo"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#dfdad8] bg-white px-3.5 text-sm font-medium text-[#9e3f48] transition-colors hover:border-[#e5484d] hover:bg-[#fff5f5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5484d]"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Xóa</span>
                  </button>
                )}
              </div>

              {/* Response Links (Bỏ chữ meo meo, chỉ giữ hai nút link phản hồi) */}
              <div className="flex flex-wrap items-center gap-2">
                {renderedCharacter.longResponseUrl && (
                  <a
                    href={renderedCharacter.longResponseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#b65d7d] px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#9e4f6c] whitespace-nowrap shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
                  >
                    <span>{renderedCharacter.longResponseLabel || 'Link'}</span>
                  </a>
                )}
                {renderedCharacter.mediumResponseUrl && (
                  <a
                    href={renderedCharacter.mediumResponseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#c58297] bg-white px-4 text-xs sm:text-sm font-semibold text-[#86405e] transition-colors hover:bg-[#fff1f7] whitespace-nowrap shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
                  >
                    <span>Link phản hồi vừa</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
