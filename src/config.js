/**
 * ULIS LEGACY — cấu hình nội dung có thể thay sau.
 * Để trống ("") nghĩa là chưa có: trang sẽ hiện trạng thái "Sắp cập nhật" / "Biểu mẫu sắp mở".
 */
export const config = {
  // Video quảng bá: link YouTube (https://www.youtube.com/watch?v=...) hoặc file .mp4 đặt trong /public
  promoVideo: '',

  // Google Form cho ba nút đóng góp
  forms: {
    review: '',      // ⭐ Viết review học phần
    documents: '',   // 📄 Gửi tài liệu học tập
    seniorTips: '',  // 💡 Chia sẻ từ sinh viên khóa trước
  },

  // Mạng xã hội
  social: {
    facebook: '',
    threads: '',
  },

  // Kho tài liệu gốc trên Google Drive
  driveRoot: 'https://drive.google.com/drive/folders/1ph9OYH1RlrbttNdUjLYpH5EeCxFTJxhA',
};
