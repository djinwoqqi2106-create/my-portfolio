import { useEffect, useRef, useState } from 'react';
import { Disc3, Music, Pause, Play, Volume1, Volume2, X } from 'lucide-react';

interface Song {
  id: string;
  title: string;
  localAudioUrl: string;
}

const SONGS: Song[] = [
  {
    id: 'song-1',
    title: 'Xóa đi 删掉 - Yên (Hứa Giai Hào)',
    localAudioUrl: '/assets/aistudio/41c96c17c6c2549939e46bbd3e07214c_4ae4438b.mp3',
  },
  {
    id: 'song-2',
    title: 'Đảo không người 无人之岛 - Nhậm Nhiên',
    localAudioUrl: '/assets/aistudio/b3f8fdedadfc4164eaf188289634754d_2b0bae56.mp3',
  },
  {
    id: 'song-3',
    title: 'Phải lớn rồi - Orange',
    localAudioUrl: '/assets/aistudio/c334abe6b1df264815adb9eed5c5aa40_e0fa4759.mp3',
  },
  {
    id: 'song-4',
    title: 'No one noticed - The Marías',
    localAudioUrl: '/assets/aistudio/f42895e841d63a73387413220e43d475_f4def467.mp3',
  },
  {
    id: 'song-5',
    title: 'Mối quan hệ không tên 不知名关系 - Y55',
    localAudioUrl: '/assets/aistudio/57950718b0efed42cafe78a82178b3cb_c0011ba6.mp3',
  },
  {
    id: 'song-6',
    title: 'Qua ngày mai - Tiên Tiên',
    localAudioUrl: '/assets/aistudio/77fda129bec1d4d75233b080df18cd43_bd638c39.mp3',
  },
  {
    id: 'song-7',
    title: 'Take care - Youz',
    localAudioUrl: '/assets/aistudio/6202cd020f2c08180e28043e93528e68_5e93dca0.mp3',
  },
  {
    id: 'song-8',
    title: 'Only you - Yebit',
    localAudioUrl: '/assets/aistudio/a494faba91e5a48a98e8015bbf8eba7c_fc125820.mp3',
  },
  {
    id: 'song-9',
    title: 'Tìm thấy nhau - SIVAN (do HoanVuu edit)',
    localAudioUrl: '/assets/aistudio/9d3f647247fb192dea01d0b7d3c1f06a_892a3c82.mp3',
  },
];

interface FloatingMusicPlayerProps {
  showButton?: boolean;
}

const STORAGE_SONG_INDEX_KEY = 'omeomeo_music_song_index_v1';
const STORAGE_IS_PLAYING_KEY = 'omeomeo_music_is_playing_v1';
const STORAGE_VOLUME_KEY = 'omeomeo_music_volume_v1';

export function FloatingMusicPlayer({ showButton = true }: FloatingMusicPlayerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_SONG_INDEX_KEY);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < SONGS.length) return parsed;
      }
    } catch {}
    return Math.floor(Math.random() * SONGS.length);
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_IS_PLAYING_KEY);
      if (saved !== null) return saved === 'true';
    } catch {}
    return true;
  });

  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_VOLUME_KEY);
      if (saved !== null) {
        const parsed = parseFloat(saved);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) return parsed;
      }
    } catch {}
    return 0.8;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SONG_INDEX_KEY, String(currentSongIndex));
      window.localStorage.setItem(STORAGE_IS_PLAYING_KEY, String(isPlaying));
      window.localStorage.setItem(STORAGE_VOLUME_KEY, String(volume));
    } catch {}
  }, [currentSongIndex, isPlaying, volume]);

  const audioRef = useRef<HTMLAudioElement>(null);

  // Draggable position state
  const [position, setPosition] = useState({ x: window.innerWidth - 75, y: window.innerHeight - 130 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number }>({
    startX: 0,
    startY: 0,
    posX: 0,
    posY: 0,
  });

  const activeSong = SONGS[currentSongIndex];

  const playRandomNextSong = () => {
    if (SONGS.length <= 1) return;
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * SONGS.length);
    } while (nextIndex === currentSongIndex);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true);
  };

  const increaseVolume = () => {
    const newVol = Math.min(1, Number((volume + 0.2).toFixed(1)));
    setVolume(newVol);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = newVol;
    }
  };

  const decreaseVolume = () => {
    const newVol = Math.max(0, Number((volume - 0.2).toFixed(1)));
    setVolume(newVol);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = newVol;
    }
  };

  // 1. Handle volume changes smoothly without reloading audio or resetting playback
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = volume;
    }
  }, [volume]);

  // 2. Handle song changes and play/pause state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    const targetSrc = activeSong.localAudioUrl;
    if (!audio.src.endsWith(targetSrc) && !audio.src.includes(targetSrc)) {
      audio.src = targetSrc;
      audio.load();
    }

    if (isPlaying) {
      audio.play().catch(() => {
        // Browser autoplay restriction fallback: play on first user interaction
        const handleFirstInteraction = () => {
          if (audio && isPlaying) {
            audio.play().catch(() => {});
          }
          window.removeEventListener('click', handleFirstInteraction);
          window.removeEventListener('pointerdown', handleFirstInteraction);
          window.removeEventListener('keydown', handleFirstInteraction);
        };
        window.addEventListener('click', handleFirstInteraction, { once: true });
        window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
        window.addEventListener('keydown', handleFirstInteraction, { once: true });
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSongIndex, activeSong]);

  // Handle drag / touch movement
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: position.x,
      posY: position.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const newX = Math.max(10, Math.min(window.innerWidth - 70, dragRef.current.posX + dx));
    const newY = Math.max(70, Math.min(window.innerHeight - 70, dragRef.current.posY + dy));
    setPosition({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const togglePlay = () => {
    const newPlaying = !isPlaying;
    setIsPlaying(newPlaying);
    const audio = audioRef.current;
    if (audio) {
      if (newPlaying) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    }
  };

  const selectSong = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.src = SONGS[index].localAudioUrl;
      audio.load();
      audio.muted = false;
      audio.volume = volume;
      audio.play().catch(() => {});
    }
  };

  return (
    <>
      {/* Local Audio Player with preload="auto" and automatic error fallback */}
      <audio
        ref={audioRef}
        src={activeSong.localAudioUrl}
        preload="auto"
        onEnded={playRandomNextSong}
        onError={() => {
          // Do not skip song on error, let audio play/retry or wait for user interaction
        }}
      />

      {/* Draggable Floating Music Button */}
      {showButton && (
        <div
          style={{ left: `${position.x}px`, top: `${position.y}px` }}
          className="fixed z-50 touch-none select-none cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <button
            type="button"
            onClick={() => {
              if (!isDragging) {
                setIsOpen(true);
                const audio = audioRef.current;
                if (audio) {
                  audio.play().catch(() => {});
                }
              }
            }}
            aria-label="Mở trình phát nhạc"
            className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#b65d7d] to-[#e8a7bf] text-white shadow-xl ring-4 ring-[#f43f5e]/40 transition-all hover:scale-110 focus-visible:outline-none animate-pulse"
          >
            <Music className={`h-6 w-6 ${isPlaying ? 'animate-bounce' : ''}`} />
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow">
              ♫
            </span>
            <span className="absolute right-16 top-1/2 -translate-y-1/2 hidden group-hover:block whitespace-nowrap rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#552239] shadow-lg border border-[#edd3d9] pointer-events-none">
              Bấm để bật nhạc 🎶
            </span>
          </button>
        </div>
      )}

      {/* Playlist & Player Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/55 p-4 backdrop-blur-xs animate-modal-backdrop-in"
          role="dialog"
          aria-modal="true"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative flex w-full max-w-md flex-col overflow-hidden rounded-[24px] border border-[#edd3d9] bg-[#fffaf4] p-6 shadow-2xl animate-modal-panel-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#edd3d9] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1f7] text-[#b65d7d]">
                  <Disc3 className={`h-5 w-5 ${isPlaying ? 'animate-spin' : ''}`} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#2e2429]">Góc Nhạc Ổ Meo Meo</h3>
                  <p className="text-xs text-[#7a6b6f]">Cùng tận hưởng giai điệu khi chọn chồng</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Đóng"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#552239] transition-colors hover:bg-[#edd3d9]/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Currently Playing Song info & controls */}
            <div className="mt-4 rounded-2xl border border-[#edd3d9] bg-[#f8f2f0] p-4">
              <p className="text-xs font-semibold text-[#86405e]">Đang phát:</p>
              <p className="mt-1 font-medium text-sm text-[#2e2429] line-clamp-1">
                {activeSong.title}
              </p>

              <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#b65d7d] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#9e4f6c]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4" />
                        <span>Tạm dừng</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        <span>Phát nhạc</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={decreaseVolume}
                      aria-label="Giảm âm lượng"
                      title="Giảm âm lượng"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#dfdad8] bg-white text-[#7a6b6f] hover:text-[#2e2429] transition-colors"
                    >
                      <Volume1 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={increaseVolume}
                      aria-label="Tăng âm lượng"
                      title="Tăng âm lượng"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#c58297] bg-[#fff1f7] text-[#86405e] hover:bg-[#ffe7f0] transition-colors"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-semibold text-[#7a6b6f] ml-0.5 tabular-nums">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>
                </div>

                <span className="text-xs text-[#7a6b6f] tabular-nums">
                  Bài {currentSongIndex + 1} / {SONGS.length}
                </span>
              </div>
            </div>

            {/* Playlist Song List */}
            <div className="mt-4 space-y-2 max-h-[260px] overflow-y-auto pr-1">
              <p className="text-xs font-semibold text-[#7a6b6f] px-1">Danh sách bài hát:</p>
              {SONGS.map((song, idx) => {
                const isSelected = idx === currentSongIndex;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => selectSong(idx)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-all ${
                      isSelected
                        ? 'bg-[#fff1f7] border border-[#c58297] text-[#552239] font-semibold'
                        : 'bg-white border border-[#dfdad8] text-[#2e2429] hover:bg-[#f8f2f0]'
                    }`}
                  >
                    <span className="line-clamp-1 pr-2">
                      {idx + 1}. {song.title}
                    </span>
                    {isSelected && isPlaying && volume > 0 && (
                      <span className="flex h-2 w-2 rounded-full bg-[#b65d7d] animate-ping shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
