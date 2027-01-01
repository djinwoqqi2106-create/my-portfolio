import { useState } from 'react';
import { ArrowUpRight, Check, Heart, Sparkles } from 'lucide-react';
import type { CharacterProfile } from '../types/character';

interface CharacterCardProps {
  character: CharacterProfile;
  isFavorite: boolean;
  isSelected: boolean;
  onSelectProfile: (character: CharacterProfile) => void;
  onToggleFavorite: (id: string) => void;
}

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

export function CharacterCard({
  character,
  isFavorite,
  isSelected,
  onSelectProfile,
  onToggleFavorite,
}: CharacterCardProps) {
  const [imageError, setImageError] = useState(false);
  const [heartPulseKey, setHeartPulseKey] = useState(0);
  const isSoftPink = SOFT_PINK_IDS.has(character.id);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[20px] bg-[#fffaf4] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 active:scale-[0.99] ${
        isSelected
          ? 'ring-2 ring-[#c58297] border border-[#c58297]'
          : isSoftPink
          ? 'border-2 border-[#f472b6]/70 shadow-sm bg-[#fff5f8]/30'
          : 'border border-[#edd3d9] hover:border-[#d59fb1]'
      }`}
    >
      {/* Portrait Container - Compact & Centered */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f3edeb]">
        <button
          type="button"
          onClick={() => onSelectProfile(character)}
          className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c58297]"
          aria-label={`Mở hồ sơ ${character.name} — nhân vật ${character.characterName}`}
        >
          {character.image && !imageError ? (
            <img
              src={character.image}
              alt={`Chân dung nhân vật ${character.characterName} — ${character.name}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${character.fallbackGradient} p-6 text-center`}
            >
              <Sparkles className="mb-3 h-7 w-7 text-[#9e6879]/70" aria-hidden="true" />
              <span className="font-display text-xl font-extrabold text-[#552239]">
                {character.characterName}
              </span>
              <span className="mt-1 text-xs text-[#86405e]">
                {character.category}
              </span>
            </div>
          )}

          {/* Soft bottom scrim strictly to ease transition into paper body */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2e2429]/20 to-transparent"
            aria-hidden="true"
          />
        </button>

        {/* Discreet Favorite Toggle (Touch target >= 40px) */}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setHeartPulseKey((prev) => prev + 1);
            onToggleFavorite(character.id);
          }}
          aria-label={
            isFavorite
              ? `Bỏ yêu thích ${character.characterName}`
              : `Thêm ${character.characterName} vào yêu thích`
          }
          aria-pressed={isFavorite}
          className={`absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297] ${
            isFavorite
              ? 'border-[#c58297] bg-[#fffaf4]/95 text-[#c55a7e]'
              : 'border-white/70 bg-[#fffaf4]/80 text-[#7a6b6f] hover:bg-[#fffaf4] hover:text-[#c55a7e]'
          }`}
        >
          <Heart
            key={heartPulseKey}
            className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''} ${
              heartPulseKey > 0 ? 'animate-heart-pop' : ''
            }`}
          />
        </button>
      </div>

      {/* Editorial Paper Content Body */}
      <button
        type="button"
        onClick={() => onSelectProfile(character)}
        className="flex flex-1 flex-col justify-between p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c58297]"
      >
        <div>
          {/* Clean Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#7a6b6f]">
            <div className="flex min-w-0 items-center gap-1.5 truncate">
              <span className="font-medium text-[#86405e]">
                {Array.isArray(character.category)
                  ? character.category.join(' · ')
                  : character.category}
              </span>
              {character.mood && (
                <>
                  <span aria-hidden="true" className="text-[#a09397]">·</span>
                  <span className="truncate text-[#8e8084] font-normal text-[11px]">{character.mood}</span>
                </>
              )}
            </div>
            {isSelected && (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#9e6879]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Đã chọn
              </span>
            )}
          </div>

          {/* Tên hồ sơ */}
          <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-[#2e2429] group-hover:text-[#86405e] transition-colors">
            {character.name}
          </h3>



          {/* Opening Message Preview */}
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#5e5155]">
            “{character.openingMessage}”
          </p>
        </div>

        {/* Subtle Read More Affordance */}
        <div className="mt-4 flex items-center justify-between border-t border-[#edd3d9]/80 pt-3.5 text-xs font-semibold text-[#9e6879]">
          <span className="whitespace-nowrap">Xem hồ sơ &amp; tin nhắn mở đầu</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </button>
    </article>
  );
}
