export type CharacterCategory =
  | 'Người yêu cũ'
  | 'Ngược'
  | 'Học đường'
  | 'Hồng hài nhi'
  | 'Trung Quốc'
  | 'Boy phố'
  | 'Không danh phận'
  | 'Việt Nam'
  | 'Khác';

export interface CharacterProfile {
  id: string;
  /** Tên hồ sơ / tiêu đề hiển thị */
  name: string;
  /** Tên đầy đủ của nhân vật */
  characterName: string;
  /** Nhóm thể loại */
  category: CharacterCategory | CharacterCategory[];
  /** Khí chất / phong thái ngắn gọn */
  mood: string;
  /** Tin nhắn mở đầu khi bắt đầu tương tác */
  openingMessage: string;
  /** Tiểu sử ngắn về nhân vật */
  shortBio: string;
  /** Đường dẫn ảnh minh họa */
  image?: string;
  /** Bảng màu dự phòng */
  fallbackGradient: string;
  /** Đánh dấu hồ sơ do người dùng tự thêm */
  isCustom?: boolean;
  /** Link phản hồi dài */
  longResponseUrl?: string;
  /** Nhãn cho link phản hồi dài */
  longResponseLabel?: string;
  /** Link phản hồi vừa */
  mediumResponseUrl?: string;
  /** Tên phản hồi dài / link */
  plotUrl?: string;
  /** Tiêu đề phụ dưới tên nhân vật */
  subTitle?: string;
}
