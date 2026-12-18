/* =====================================================================
   CẤU HÌNH — CHỈ CẦN SỬA FILE NÀY
   ===================================================================== */
window.CONFIG = {

  // Tên người nhận: hiện ở cảnh mở đầu (MERRY → CHRISTMAS → Tên),
  // tên bánh gừng ("Bánh gừng ...") và chữ bay ở cảnh cuối.
  // (Tên đầy đủ "Tô Hoàng Yến Anh" dài quá sẽ bị thu nhỏ ở cảnh mở đầu, nên dùng "Yến Anh".)
  ten: "Yến Anh",

  // Ảnh khuôn mặt để gắn vào bánh gừng (nên là ảnh chân dung, mặt ở giữa ảnh).
  anhBanhGung: "images/mat.jpg",

  // Ảnh bay ở cảnh cuối: bỏ ảnh vào thư mục images rồi ghi tên file vào đây.
  anh: [
    "images/anh1.jpg",
    "images/anh2.jpg",
    "images/anh3.jpg",
    "images/anh4.jpg",
    "images/anh5.jpg",
    "images/anh6.jpg",
    "images/anh7.jpg",
    "images/anh8.jpg",
    "images/anh9.jpg",
    "images/anh10.jpg",
    "images/anh11.jpg",
    "images/anh12.jpg",
  ],

  // Nhạc nền (không bắt buộc): bỏ file mp3 vào thư mục music.
  nhac: "music/nhac.mp3",

  // Nhạc bắt đầu từ giây thứ mấy (0 = từ đầu bài). Ví dụ 78 = bắt đầu ở 1:18.
  nhacBatDau: 0,

  // Lá thư. Mỗi dòng trong danh sách là một đoạn văn.
  thu: [
    "Gửi Tô Hoàng Yến Anh, cô gái anh thương nhất 🌟",
    "Giáng sinh năm nay anh không biết tặng em món gì cho thật đặc biệt, nên anh tự tay làm trang web nhỏ này. Không to tát gì đâu, nhưng từng góc nhỏ ở đây đều là anh vừa làm vừa nghĩ về em.",
    "Anh vẫn nhớ những ngày ở Thượng Hải: em quấn chiếc khăn len đứng bên bờ sông, anh lóng ngóng chỉnh tóc cho em chụp ảnh, rồi tối đến hai đứa cầm hai cốc đồ ăn vặt đi dạo trong gió lạnh. Thành phố ấy đẹp thật, nhưng thứ anh nhớ nhất vẫn là nụ cười của em dưới ánh đèn.",
    "Cảm ơn em đã ở bên anh qua những chuyến đi xa, những ngày cùng nhau lo cho các bạn nhỏ, những bữa ăn đông vui và cả những lúc chỉ có hai đứa. Có em, mùa đông nào cũng thấy ấm hơn.",
    "Mong là Giáng sinh này, và thật nhiều Giáng sinh sau nữa, anh vẫn được đứng cạnh em, cùng em đi thêm thật nhiều nơi và chụp thêm thật nhiều tấm ảnh nữa nhé.",
    "Chúc em một mùa Giáng sinh an lành, luôn khỏe mạnh và luôn cười thật tươi. Merry Christmas, Yến Anh! 🎄",
  ],
  kyTen: "Duy Thanh",

  // Chữ bay ở cảnh cuối. "{ten}" sẽ được thay bằng tên người nhận.
  chuBay: [
    "Merry Christmas",
    "Giáng sinh vui vẻ",
    "Giáng sinh có anh 💙",
    "{ten} 💙",
    "Mãi iu {ten} 💙",
    "Duy Thanh 💙 {ten}",
    "Giáng sinh an lành",
  ],

  // Link trang web sau khi đăng lên mạng (dùng để tạo thẻ mã QR trong qr.html).
  link: "https://thanhnd141-ux.github.io/giang-sinh-yen-anh/",
};
