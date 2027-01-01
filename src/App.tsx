import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Bell, Cat, Check, ChevronDown, ChevronUp, Heart, Search, Sparkles, X } from 'lucide-react';
import { AddCharacterModal } from './components/AddCharacterModal';
import { AnnouncementView } from './components/AnnouncementView';
import { CharacterCard } from './components/CharacterCard';
import { CharacterProfileModal } from './components/CharacterProfileModal';
import { DiaryHero } from './components/DiaryHero';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';
import { GlobalFallingEffects } from './components/GlobalFallingEffects';
import { MoodCharacterModal } from './components/MoodCharacterModal';
import { WelcomeBulletinModal } from './components/WelcomeBulletinModal';
import { WelcomePage } from './components/WelcomePage';
import { CHARACTER_CATEGORIES, DEFAULT_CHARACTERS } from './data/characters';
import type { CharacterCategory, CharacterProfile } from './types/character';

type FilterTab = 'Tất cả' | CharacterCategory | 'Yêu thích';

const STORAGE_CUSTOM_KEY = 'omeomeo_custom_characters_v1';
const STORAGE_FAVORITES_KEY = 'omeomeo_favorite_characters_v1';
const STORAGE_SELECTED_KEY = 'omeomeo_selected_character_id_v1';

const FOOTER_LEFT_WORDS = ['Welcome', 'to', 'Meo', "Meo's", 'House'];
const FOOTER_RIGHT_WORDS = ['© 2026', 'mèo', 'béo', 'và', 'mèo', 'ốm'];

function loadJsonFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [customCharacters, setCustomCharacters] = useState<CharacterProfile[]>(() =>
    loadJsonFromStorage<CharacterProfile[]>(STORAGE_CUSTOM_KEY, [])
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadJsonFromStorage<string[]>(STORAGE_FAVORITES_KEY, [])
  );
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(() =>
    loadJsonFromStorage<string | null>(STORAGE_SELECTED_KEY, null)
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('Tất cả');
  const [mainView, setMainView] = useState<'announcements' | 'characters'>('announcements');
  const [openedCharacterId, setOpenedCharacterId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isMoodModalOpen, setIsMoodModalOpen] = useState(false);
  const [isWelcomeBulletinOpen, setIsWelcomeBulletinOpen] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [isEntered, setIsEntered] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('omeomeo_entered_diary_v1') === 'true';
    } catch {
      return false;
    }
  });

  const handleEnterDiary = () => {
    setIsEntered(true);
    setIsWelcomeBulletinOpen(true);
    try {
      window.sessionStorage.setItem('omeomeo_entered_diary_v1', 'true');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CUSTOM_KEY,
        JSON.stringify(customCharacters)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customCharacters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_FAVORITES_KEY,
        JSON.stringify(favoriteIds)
      );
    } catch {
      // Ignore storage errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_SELECTED_KEY,
        JSON.stringify(selectedCharacterId)
      );
    } catch {
      // Ignore storage errors
    }
  }, [selectedCharacterId]);

  const allCharacters = useMemo(
    () => [...customCharacters, ...DEFAULT_CHARACTERS],
    [customCharacters]
  );

  const filteredCharacters = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return allCharacters.filter((item) => {
      if (activeFilter === 'Yêu thích' && !favoriteIds.includes(item.id)) {
        return false;
      }
      if (
        activeFilter !== 'Tất cả' &&
        activeFilter !== 'Yêu thích' &&
        !(Array.isArray(item.category)
          ? item.category.includes(activeFilter as CharacterCategory)
          : item.category === activeFilter)
      ) {
        return false;
      }

      if (!normalizedQuery) return true;
      const catMatch = Array.isArray(item.category)
        ? item.category.some((c) => c.toLowerCase().includes(normalizedQuery))
        : item.category.toLowerCase().includes(normalizedQuery);
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.characterName.toLowerCase().includes(normalizedQuery) ||
        item.openingMessage.toLowerCase().includes(normalizedQuery) ||
        catMatch
      );
    });
  }, [allCharacters, activeFilter, favoriteIds, searchQuery]);

  const openedIndex = useMemo(
    () => filteredCharacters.findIndex((item) => item.id === openedCharacterId),
    [filteredCharacters, openedCharacterId]
  );

  const openedCharacter = useMemo(() => {
    if (!openedCharacterId) return null;
    if (openedIndex >= 0) return filteredCharacters[openedIndex];
    return allCharacters.find((item) => item.id === openedCharacterId) ?? null;
  }, [openedCharacterId, openedIndex, filteredCharacters, allCharacters]);

  const chosenCharacter = useMemo(
    () => allCharacters.find((item) => item.id === selectedCharacterId) ?? null,
    [allCharacters, selectedCharacterId]
  );

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCharacter = (profile: CharacterProfile) => {
    setCustomCharacters((prev) => [profile, ...prev]);
    setActiveFilter('Tất cả');
    setSearchQuery('');
    setOpenedCharacterId(profile.id);
  };

  const handleDeleteCustomCharacter = (id: string) => {
    setCustomCharacters((prev) => prev.filter((item) => item.id !== id));
    setFavoriteIds((prev) => prev.filter((item) => item !== id));
    if (selectedCharacterId === id) {
      setSelectedCharacterId(null);
    }
    setOpenedCharacterId(null);
  };

  const handleNavigateProfile = (direction: 'prev' | 'next') => {
    const list = filteredCharacters.length > 0 ? filteredCharacters : allCharacters;
    if (list.length <= 1 || !openedCharacter) return;
    const idx = list.findIndex((item) => item.id === openedCharacter.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % list.length
        : (idx - 1 + list.length) % list.length;
    setOpenedCharacterId(list[nextIdx].id);
  };

  const galleryFilterTabs: FilterTab[] = [
    'Tất cả',
    ...CHARACTER_CATEGORIES,
  ];

  return (
    <>
      {!isEntered && <WelcomePage onEnter={handleEnterDiary} />}
      <div className="min-h-screen flex flex-col relative isolate">
        <GlobalFallingEffects />
        {/* Top Navigation Bar with Thông báo từ Meo Tổng, Tập đoàn Meo Thị, Yêu thích */}
      <header className="sticky top-0 z-40 border-b border-[#dfdad8] bg-[#f8f2f0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          {/* Brand Wordmark */}
          <a
            href="#bo-suu-tap"
            className="text-base sm:text-lg font-bold tracking-tight text-[#2e2429] whitespace-nowrap shrink-0 hover:text-[#86405e] transition-colors"
          >
            con mèo kêu sao??
          </a>

          {/* Main Navigation Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              type="button"
              onClick={() => {
                setMainView('announcements');
                const el = document.getElementById('bo-suu-tap');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                mainView === 'announcements'
                  ? 'bg-[#b65d7d] text-white shadow-md'
                  : 'bg-[#eee8e6] text-[#6e5f63] hover:bg-[#e4dbd8] hover:text-[#2e2429]'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Thông báo từ Meo Tổng</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMainView('characters');
                setActiveFilter('Tất cả');
                const el = document.getElementById('bo-suu-tap');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                mainView === 'characters' && activeFilter !== 'Yêu thích'
                  ? 'bg-[#b65d7d] text-white shadow-md'
                  : 'bg-[#eee8e6] text-[#6e5f63] hover:bg-[#e4dbd8] hover:text-[#2e2429]'
              }`}
            >
              <Cat className="w-4 h-4" />
              <span>Tập đoàn Meo Thị</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMainView('characters');
                setActiveFilter('Yêu thích');
                const el = document.getElementById('danh-sach-nhan-vat');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-9 px-3.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                mainView === 'characters' && activeFilter === 'Yêu thích'
                  ? 'bg-[#b65d7d] text-white shadow-md'
                  : 'bg-[#eee8e6] text-[#6e5f63] hover:bg-[#e4dbd8] hover:text-[#2e2429]'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Yêu thích {favoriteIds.length > 0 ? `(${favoriteIds.length})` : ''}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="bo-suu-tap" className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        {mainView === 'announcements' ? (
          <AnnouncementView
            characters={allCharacters}
            onSelectCharacter={(id) => setOpenedCharacterId(id)}
            onOpenMoodModal={() => setIsMoodModalOpen(true)}
          />
        ) : (
          <>
            {/* Spiral Diary & Cloud Hero */}
            <DiaryHero />

            {/* Chosen Character Confirmation Strip */}
            {chosenCharacter && (
              <section
                aria-label="Nhân vật đang chọn"
                className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#edd3d9] bg-[#fffaf4] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff1f7] text-[#86405e] border border-[#edd3d9]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#7a6b6f]">
                      Nhân vật bạn đang chọn · {chosenCharacter.category}
                    </p>
                    <p className="truncate text-sm sm:text-base font-semibold text-[#2e2429]">
                      {chosenCharacter.characterName}{' '}
                      <span className="font-normal text-[#7a6b6f]">
                        — {chosenCharacter.name}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setOpenedCharacterId(chosenCharacter.id)}
                    className="h-10 rounded-xl border border-[#edd3d9] bg-[#f8f2f0] px-4 text-xs sm:text-sm font-semibold text-[#552239] transition-colors hover:border-[#c58297] hover:bg-[#fff1f7] whitespace-nowrap shrink-0"
                  >
                    Mở hồ sơ
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCharacterId(null)}
                    aria-label="Bỏ chọn nhân vật hiện tại"
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-[#7a6b6f] transition-colors hover:bg-[#eee8e6] hover:text-[#2e2429]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </section>
            )}

        {/* Character Selection Gallery */}
        <section
          id="danh-sach-nhan-vat"
          aria-labelledby="gallery-heading"
          className="py-8 sm:py-12"
        >
          {/* Section Title & Count */}
          {activeFilter !== 'Yêu thích' ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="gallery-heading"
                  className="inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#2e2429]"
                >
                  <span>Buffet chọn chồng</span>
                  <Cat className="h-6 w-6 text-[#b65d7d]" aria-hidden="true" />
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm sm:text-base text-[#7a6b6f]">
                  <span>Nhấp vào từng chủ đề để lựa chồng đơn giản hơn nhé</span>
                  <Heart className="h-4 w-4 fill-[#c55a7e] text-[#c55a7e]" aria-hidden="true" />
                </p>
              </div>
              <div className="flex items-center gap-4 whitespace-nowrap">
                <p className="text-sm text-[#7a6b6f] tabular-nums">
                  Hiển thị {filteredCharacters.length} / {allCharacters.length} hồ sơ
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="gallery-heading"
                  className="inline-flex items-center gap-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#2e2429]"
                >
                  <span>Hồ sơ yêu thích</span>
                  <Heart className="h-6 w-6 fill-[#c55a7e] text-[#c55a7e]" aria-hidden="true" />
                </h2>
              </div>
              <div className="flex items-center gap-4 whitespace-nowrap">
                {favoriteIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setFavoriteIds([])}
                    className="text-xs font-medium text-[#86405e] hover:underline underline-offset-4 transition-colors"
                  >
                    Xóa hết yêu thích
                  </button>
                )}
                <p className="text-sm text-[#7a6b6f] tabular-nums">
                  Hiển thị {filteredCharacters.length} hồ sơ
                </p>
              </div>
            </div>
          )}

          {/* Search & Interactive Filter Controls */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#897a7e]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Tìm theo tên hoặc tên nhân vật..."
                aria-label="Tìm kiếm nhân vật"
                className="h-11 w-full rounded-xl border border-[#dfdad8] bg-[#fffaf4] pl-10 pr-9 text-sm text-[#2e2429] placeholder:text-[#897a7e] focus:border-[#c58297] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#7a6b6f] hover:bg-[#eee8e6]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Interactive Segmented Filter Tabs */}
            {activeFilter !== 'Yêu thích' && (
              <div
                role="tablist"
                aria-label="Lọc theo nhóm nhân vật"
                className="flex flex-wrap items-center gap-1 rounded-xl bg-[#eee8e6] p-1"
              >
                {(isFilterExpanded ? galleryFilterTabs : galleryFilterTabs.slice(0, 3)).map((tab) => {
                  const isActive = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveFilter(tab);
                        const el = document.getElementById('danh-sach-nhan-vat');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`h-9 rounded-lg px-3.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297] ${
                        isActive
                          ? 'bg-[#fffaf4] text-[#552239] shadow-xs'
                          : 'text-[#6e5f63] hover:text-[#2e2429]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}

                {galleryFilterTabs.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setIsFilterExpanded((prev) => !prev)}
                    aria-expanded={isFilterExpanded}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-dashed border-[#c58297]/70 bg-[#fff1f7]/70 px-3 text-xs sm:text-sm font-semibold text-[#86405e] transition-colors hover:border-[#b65d7d] hover:bg-[#fff1f7] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
                  >
                    {isFilterExpanded ? (
                      <>
                        <span>Thu gọn</span>
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>+{galleryFilterTabs.length - 3} mục</span>
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 3-Column Editorial Profile Grid */}
          {filteredCharacters.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCharacters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  isFavorite={favoriteIds.includes(character.id)}
                  isSelected={selectedCharacterId === character.id}
                  onSelectProfile={(item) => setOpenedCharacterId(item.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-[#edd3d9] bg-[#fffaf4] px-6 py-14 text-center">
              <p className="text-base font-semibold text-[#552239]">
                Chưa tìm thấy hồ sơ nhân vật phù hợp
              </p>
              <p className="mt-1.5 text-sm text-[#7a6b6f]">
                {activeFilter === 'Yêu thích'
                  ? 'Bạn chưa đánh dấu yêu thích nhân vật nào. Hãy nhấn biểu tượng trái tim trên thẻ nhân vật để lưu lại nhé.'
                  : 'Thử đổi từ khóa tìm kiếm hoặc quay về xem toàn bộ bộ sưu tập.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('Tất cả');
                }}
                className="mt-5 inline-flex h-10 items-center rounded-xl bg-[#b65d7d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#9e4f6c] whitespace-nowrap"
              >
                Xem tất cả hồ sơ
              </button>
            </div>
          )}
        </section>

        {/* Updated "Tìm bọn tui ở" Section */}
        <section
          id="huong-dan"
          aria-labelledby="guide-heading"
          className="mb-14 border-t border-[#dfdad8] pt-10"
        >
          <div className="flex flex-col gap-4 max-w-xl">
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
                  onClick={() => setIsQrModalOpen(true)}
                  className="inline-flex items-center gap-2 text-left hover:text-[#b65d7d] hover:underline underline-offset-4 transition-colors focus-visible:outline-none"
                >
                  <span className="text-xs text-[#7a6b6f]">3.</span>
                  <span>gửi hạt mèo ở đâyy</span>
                </button>
              </li>
            </ul>
          </div>
        </section>
          </>
        )}
      </main>

      {/* Footer matching reference wave aesthetic */}
      <footer className="border-t border-[#dfdad8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[#2e2429]/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p
            className="flex flex-wrap gap-x-[0.28em] font-medium text-[#2e2429]"
            aria-label="Welcome to Meo Meo's House"
          >
            {FOOTER_LEFT_WORDS.map((word, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className="footer-wave-word"
                style={{ '--wave-delay': `${idx * -0.22}s` } as CSSProperties}
              >
                {word}
              </span>
            ))}
          </p>

          <p
            className="flex flex-wrap gap-x-[0.28em]"
            aria-label="© 2026 mèo béo và mèo ốm"
          >
            {FOOTER_RIGHT_WORDS.map((word, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className="footer-wave-word"
                style={
                  {
                    '--wave-delay': idx === 0 ? '0s' : `${-0.8 - (idx - 1) * 0.22}s`,
                  } as CSSProperties
                }
              >
                {word}
              </span>
            ))}
          </p>
        </div>
      </footer>

      {/* Profile Detail Modal */}
      <CharacterProfileModal
        character={openedCharacter}
        totalCount={
          filteredCharacters.length > 0
            ? filteredCharacters.length
            : allCharacters.length
        }
        currentIndex={
          openedIndex >= 0
            ? openedIndex
            : allCharacters.findIndex((c) => c.id === openedCharacter?.id)
        }
        isFavorite={
          openedCharacter ? favoriteIds.includes(openedCharacter.id) : false
        }
        isSelected={
          openedCharacter ? selectedCharacterId === openedCharacter.id : false
        }
        onClose={() => setOpenedCharacterId(null)}
        onPrev={() => handleNavigateProfile('prev')}
        onNext={() => handleNavigateProfile('next')}
        onToggleFavorite={handleToggleFavorite}
        onChooseCharacter={(item) => setSelectedCharacterId(item.id)}
        onDeleteCustom={handleDeleteCustomCharacter}
      />

      {/* Add Custom Character Modal */}
      <AddCharacterModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddCharacter}
      />

      {/* QR Code Modal for "gửi hạt mèo ở đâyy" */}
      {isQrModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/60 p-4 backdrop-blur-xs animate-modal-backdrop-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={() => setIsQrModalOpen(false)}
        >
          <div
            className="relative flex max-w-md flex-col overflow-hidden rounded-[24px] border border-[#edd3d9] bg-[#fffaf4] p-6 shadow-2xl animate-modal-panel-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#edd3d9]">
              <h3 id="qr-modal-title" className="text-base font-bold text-[#552239]">
                Góp Quỹ trên MoMo — Thức ăn cho mèo béo và mèo ốm
              </h3>
              <button
                type="button"
                onClick={() => setIsQrModalOpen(false)}
                aria-label="Đóng"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#552239] transition-colors hover:bg-[#edd3d9]/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center">
              <img
                src="/assets/aistudio/f7416cc6-34b5-4236-928c-2f9efe8cd434_42ac3754.jpg"
                alt="Mã QR MoMo góp quỹ"
                className="w-full max-w-[320px] rounded-2xl border border-[#edd3d9] object-contain shadow-sm"
              />
              <p className="mt-3 text-xs text-[#7a6b6f] text-center">
                Quét mã QR qua ứng dụng MoMo để gửi hạt mèo nhé! Cảm ơn bạn rất nhiều 🐾
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Bulletin Board Modal */}
      <WelcomeBulletinModal
        isOpen={isWelcomeBulletinOpen}
        onClose={() => setIsWelcomeBulletinOpen(false)}
      />

      {/* Mood Character Recommendation Modal */}
      <MoodCharacterModal
        isOpen={isMoodModalOpen}
        onClose={() => setIsMoodModalOpen(false)}
        characters={allCharacters}
        onSelectCharacter={(id) => setOpenedCharacterId(id)}
      />

      {/* Floating Draggable Music Note Player */}
      <FloatingMusicPlayer showButton={true} />
    </div>
    </>
  );
}
