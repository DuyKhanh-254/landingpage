/**
 * ULIS LEGACY — cấu hình nội dung có thể thay sau.
 * Để trống ("") nghĩa là chưa có: trang sẽ hiện trạng thái "Sắp cập nhật" / "Biểu mẫu sắp mở".
 */
export const config = {
  // Video quảng bá: link YouTube (https://www.youtube.com/watch?v=...) hoặc file .mp4 đặt trong /public
  promoVideo: './video.mp4',

  // Google Form cho ba nút đóng góp
  forms: {
    review: 'https://forms.gle/SxvpcTfhZBCGEeiaA',      // ⭐ Viết review học phần (chia sẻ + review học phần)
    documents: 'https://forms.gle/6oAFevE7Srda66qWA',   // 📄 Gửi tài liệu học tập
    seniorTips: 'https://forms.gle/k8yGytdjDiUJRASC6',  // 💡 Chia sẻ từ sinh viên khóa trước
  },

  // Mạng xã hội
  social: {
    facebook: '',
    threads: '',
  },

  // Nút "Chia sẻ trải nghiệm sử dụng" ở mục Ý kiến (trang bình chọn Menti)
  experienceVote: 'https://www.menti.com/al8ommmog197',

  // Kho tài liệu gốc trên Google Drive
  driveRoot: 'https://drive.google.com/drive/folders/1ph9OYH1RlrbttNdUjLYpH5EeCxFTJxhA',
};
