import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { CHARACTER_CATEGORIES } from '../data/characters';
import type { CharacterCategory, CharacterProfile } from '../types/character';

interface AddCharacterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (profile: CharacterProfile) => void;
}

const FALLBACK_GRADIENTS = [
  'from-[#f9dde6] via-[#f6e6dc] to-[#ecd2da]',
  'from-[#e7d6e8] via-[#f4e4ea] to-[#d8c8de]',
  'from-[#f4e2d4] via-[#f9ede6] to-[#ebd4c8]',
  'from-[#f5d5e0] via-[#faf0e6] to-[#e9c8d4]',
];

export function AddCharacterModal({
  isOpen,
  onClose,
  onAdd,
}: AddCharacterModalProps) {
  const [name, setName] = useState('');
  const [characterName, setCharacterName] = useState('');
  const [category, setCategory] = useState<CharacterCategory>('Người yêu cũ');
  const [mood, setMood] = useState('');
  const [openingMessage, setOpeningMessage] = useState('');
  const [shortBio, setShortBio] = useState('');
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError('Vui lòng chọn ảnh có dung lượng nhỏ hơn 3MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setName('');
    setCharacterName('');
    setCategory('Người yêu cũ');
    setMood('');
    setOpeningMessage('');
    setShortBio('');
    setImagePreview(undefined);
    setError('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!name.trim() || !characterName.trim() || !openingMessage.trim()) {
      setError('Vui lòng nhập đầy đủ Tên hồ sơ, Tên nhân vật và Tin nhắn mở đầu.');
      return;
    }

    const newProfile: CharacterProfile = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      characterName: characterName.trim(),
      category,
      mood: mood.trim() || 'Dịu dàng',
      openingMessage: openingMessage.trim(),
      shortBio:
        shortBio.trim() ||
        `Hồ sơ nhân vật ${characterName.trim()} được lưu trong cuốn nhật kí Ổ Meo Meo.`,
      image: imagePreview,
      fallbackGradient:
        FALLBACK_GRADIENTS[Math.floor(Math.random() * FALLBACK_GRADIENTS.length)],
      isCustom: true,
    };

    onAdd(newProfile);
    resetForm();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2429]/55 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-character-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-[24px] border border-[#edd3d9] bg-[#fffaf4] shadow-[0_24px_60px_rgba(46,36,41,0.28)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#edd3d9] bg-[#f8f2f0]/85 px-6 py-4">
          <h2
            id="add-character-title"
            className="text-lg font-bold tracking-tight text-[#2e2429]"
          >
            Thêm hồ sơ nhân vật mới
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#552239] transition-colors hover:bg-[#edd3d9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c58297]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[#e5484d]/30 bg-[#fff3f3] px-4 py-3 text-sm text-[#9e3f48]"
            >
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="input-profile-name"
                className="block text-sm font-medium text-[#552239]"
              >
                Tên hồ sơ <span className="text-[#b65d7d]">*</span>
              </label>
              <input
                id="input-profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Chàng chủ tiệm bánh ngọt"
                className="mt-1.5 w-full rounded-xl border border-[#dfdad8] bg-white px-3.5 py-2.5 text-sm text-[#2e2429] placeholder:text-[#9c8c90] focus:border-[#c58297] focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="input-character-name"
                className="block text-sm font-medium text-[#552239]"
              >
                Tên nhân vật <span className="text-[#b65d7d]">*</span>
              </label>
              <input
                id="input-character-name"
                type="text"
                value={characterName}
                onChange={(e) => setCharacterName(e.target.value)}
                placeholder="VD: Cố An Nhiên"
                className="mt-1.5 w-full rounded-xl border border-[#dfdad8] bg-white px-3.5 py-2.5 text-sm text-[#2e2429] placeholder:text-[#9c8c90] focus:border-[#c58297] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="input-category"
                className="block text-sm font-medium text-[#552239]"
              >
                Nhóm thể loại
              </label>
              <select
                id="input-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as CharacterCategory)}
                className="mt-1.5 w-full rounded-xl border border-[#dfdad8] bg-white px-3.5 py-2.5 text-sm text-[#2e2429] focus:border-[#c58297] focus:outline-none"
              >
                {CHARACTER_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="input-mood"
                className="block text-sm font-medium text-[#552239]"
              >
                Tính cách / Khí chất
              </label>
              <input
                id="input-mood"
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="VD: Ôn nhu · Hay cười"
                className="mt-1.5 w-full rounded-xl border border-[#dfdad8] bg-white px-3.5 py-2.5 text-sm text-[#2e2429] placeholder:text-[#9c8c90] focus:border-[#c58297] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="input-opening-message"
              className="block text-sm font-medium text-[#552239]"
            >
              Tin nhắn mở đầu <span className="text-[#b65d7d]">*</span>
            </label>
            <textarea
              id="input-opening-message"
              rows={4}
              value={openingMessage}
              onChange={(e) => setOpeningMessage(e.target.value)}
              placeholder="Nhập câu chào hoặc đoạn hội thoại mở đầu của nhân vật..."
              className="mt-1.5 w-full rounded-xl border border-[#dfdad8] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#2e2429] placeholder:text-[#9c8c90] focus:border-[#c58297] focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="input-short-bio"
              className="block text-sm font-medium text-[#552239]"
            >
              Giới thiệu ngắn (không bắt buộc)
            </label>
            <textarea
              id="input-short-bio"
              rows={2}
              value={shortBio}
              onChange={(e) => setShortBio(e.target.value)}
              placeholder="Vài dòng mô tả bối cảnh hoặc điểm đáng nhớ của nhân vật..."
              className="mt-1.5 w-full rounded-xl border border-[#dfdad8] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#2e2429] placeholder:text-[#9c8c90] focus:border-[#c58297] focus:outline-none"
            />
          </div>

          {/* Optional Image Upload */}
          <div>
            <span className="block text-sm font-medium text-[#552239]">
              Ảnh nhân vật (không bắt buộc)
            </span>
            <div className="mt-1.5 flex items-center gap-4">
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#dfdad8] bg-white px-4 text-sm font-medium text-[#552239] transition-colors hover:border-[#c58297] hover:bg-[#fff1f7]">
                <ImagePlus className="h-4 w-4 text-[#86405e]" aria-hidden="true" />
                <span>Chọn ảnh từ máy</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="sr-only"
                />
              </label>

              {imagePreview && (
                <div className="flex items-center gap-2">
                  <img
                    src={imagePreview}
                    alt="Xem trước ảnh nhân vật"
                    className="h-10 w-10 rounded-lg border border-[#edd3d9] object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setImagePreview(undefined)}
                    className="text-xs font-medium text-[#86405e] hover:underline"
                  >
                    Bỏ ảnh
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Submit Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-[#edd3d9] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-xl border border-[#dfdad8] bg-white px-4 text-sm font-medium text-[#552239] transition-colors hover:border-[#c58297] whitespace-nowrap shrink-0"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="h-10 rounded-xl bg-[#b65d7d] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9e4f6c] whitespace-nowrap shrink-0"
            >
              Lưu hồ sơ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
