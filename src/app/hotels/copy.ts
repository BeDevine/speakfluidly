export type Lang = "en" | "vi";

type Item = { title: string; text: string };

export type HotelsCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  photoAlt: string;
  photoCaption: string;
  whyTitle: string;
  whyLead: string;
  reasons: Item[];
  topicsTitle: string;
  topics: Item[];
  howTitle: string;
  steps: Item[];
  programmeLabel: string;
  price: string;
  priceNote: string;
  included: string[];
  teacherTitle: string;
  teacherBio: string;
  moreAbout: string;
  quoteCaption: string;
  finalTitle: string;
  finalText: string;
};

export const copy: Record<Lang, HotelsCopy> = {
  en: {
    eyebrow: "On-site English coaching for hotel teams in Da Nang",
    title: "Front-desk English your guests will notice",
    lead: "Live speaking practice for reception, concierge, restaurant and spa staff, at your hotel, with a qualified native teacher. Built around the conversations your team has every day.",
    ctaPrimary: "Book a free trial session",
    ctaSecondary: "See the programme",
    photoAlt: "Barry Devine, English teacher",
    photoCaption: "PGCE-qualified teacher · 17 years, 8 countries",
    whyTitle: "Why a real teacher, in the room",
    whyLead:
      "Apps can drill vocabulary. Guests judge your staff on how they speak: clearly, warmly and without freezing when something goes wrong.",
    reasons: [
      {
        title: "Real conversation, every session",
        text: "Staff spend the session speaking: role-plays, guest scenarios and live correction, not worksheets.",
      },
      {
        title: "Your hotel, your situations",
        text: "Sessions use your own check-in steps, menus, spa list and standards, so practice turns straight into better shifts.",
      },
      {
        title: "The same teacher each week",
        text: "One teacher who knows your team, tracks each person's progress and reports back to you.",
      },
    ],
    topicsTitle: "What your team practises",
    topics: [
      { title: "Check-in and check-out", text: "Welcomes, explaining the room, payments, late check-out." },
      { title: "Handling complaints", text: "Staying calm, apologising well and offering a fix." },
      { title: "Phone calls and messages", text: "Bookings, requests and clear replies on the phone and in chat." },
      { title: "Recommending and upselling", text: "Room upgrades, the spa, the restaurant and tours, naturally." },
      { title: "Directions and local tips", text: "Getting around Da Nang and Hoi An, beaches, food and transport." },
      { title: "Small talk with guests", text: "The friendly chat that turns a stay into a five-star review." },
    ],
    howTitle: "How it works",
    steps: [
      { title: "A free trial session at your hotel", text: "I meet your team, hear them speak and agree the goals with you." },
      { title: "A programme built around your hotel", text: "Regular on-site sessions, scheduled around shifts and busy seasons." },
      { title: "Progress you can see", text: "A short monthly report for managers or HR on each group's progress." },
    ],
    programmeLabel: "Team programme",
    price: "Price on request",
    priceNote: "Shaped around your team size and schedule.",
    included: [
      "Small groups, so everyone speaks",
      "Regular on-site sessions, planned around shifts",
      "Material built from your hotel's own standards",
      "Monthly progress report",
      "Invoice for your accounts team",
    ],
    teacherTitle: "Your teacher",
    teacherBio:
      "I'm Barry Devine, a PGCE-qualified native English teacher with 17 years of teaching in eight countries, including Vietnam, plus degrees in Computer Science and Business. I've taught teenagers, university students and working professionals, and I focus on the English people actually use at work.",
    moreAbout: "More about me →",
    quoteCaption: "Thuy, student since 2022",
    finalTitle: "Try one session with your team, free",
    finalText:
      "Tell me your hotel and team size, and I'll come in for a free session so you can see how it works before you commit.",
  },
  vi: {
    eyebrow: "Đào tạo tiếng Anh giao tiếp tại chỗ cho đội ngũ khách sạn ở Đà Nẵng",
    title: "Tiếng Anh tự tin cho đội ngũ phục vụ khách",
    lead: "Luyện nói trực tiếp cho nhân viên lễ tân, concierge, nhà hàng và spa ngay tại khách sạn của bạn, cùng giáo viên bản ngữ có chuyên môn. Nội dung xoay quanh những tình huống giao tiếp mà đội ngũ của bạn gặp mỗi ngày.",
    ctaPrimary: "Đăng ký buổi học thử miễn phí",
    ctaSecondary: "Xem chương trình",
    photoAlt: "Barry Devine, giáo viên tiếng Anh",
    photoCaption: "Giáo viên có chứng chỉ sư phạm PGCE · 17 năm, 8 quốc gia",
    whyTitle: "Vì sao cần giáo viên thật, ngay tại chỗ",
    whyLead:
      "Ứng dụng có thể giúp học từ vựng. Nhưng khách đánh giá nhân viên qua cách họ nói: rõ ràng, thân thiện và không lúng túng khi có sự cố.",
    reasons: [
      {
        title: "Giao tiếp thật trong mỗi buổi học",
        text: "Nhân viên dành phần lớn thời gian để nói: đóng vai, xử lý tình huống với khách và được sửa lỗi ngay, không phải làm bài tập trên giấy.",
      },
      {
        title: "Khách sạn của bạn, tình huống của bạn",
        text: "Bài học dựa trên quy trình nhận phòng, thực đơn, dịch vụ spa và tiêu chuẩn riêng của khách sạn, để những gì luyện tập được áp dụng ngay trong ca làm việc.",
      },
      {
        title: "Cùng một giáo viên mỗi tuần",
        text: "Một giáo viên hiểu đội ngũ của bạn, theo dõi tiến bộ của từng người và báo cáo lại cho bạn.",
      },
    ],
    topicsTitle: "Nội dung luyện tập",
    topics: [
      { title: "Nhận phòng và trả phòng", text: "Chào đón khách, giới thiệu phòng, thanh toán, trả phòng muộn." },
      { title: "Xử lý phàn nàn", text: "Giữ bình tĩnh, xin lỗi đúng cách và đưa ra giải pháp." },
      { title: "Điện thoại và tin nhắn", text: "Đặt phòng, yêu cầu của khách và phản hồi rõ ràng qua điện thoại và tin nhắn." },
      { title: "Tư vấn và bán thêm dịch vụ", text: "Nâng hạng phòng, spa, nhà hàng và tour một cách tự nhiên." },
      { title: "Chỉ đường và gợi ý địa phương", text: "Di chuyển ở Đà Nẵng và Hội An, bãi biển, ẩm thực và phương tiện." },
      { title: "Trò chuyện xã giao với khách", text: "Những câu chuyện thân thiện giúp kỳ nghỉ trở thành một đánh giá 5 sao." },
    ],
    howTitle: "Cách thức hoạt động",
    steps: [
      { title: "Buổi học thử miễn phí tại khách sạn", text: "Tôi gặp đội ngũ của bạn, nghe các bạn nói và cùng bạn thống nhất mục tiêu." },
      { title: "Chương trình thiết kế riêng cho khách sạn", text: "Các buổi học định kỳ tại chỗ, sắp xếp theo ca làm việc và mùa cao điểm." },
      { title: "Tiến bộ rõ ràng", text: "Báo cáo ngắn hằng tháng cho quản lý hoặc phòng nhân sự về tiến bộ của từng nhóm." },
    ],
    programmeLabel: "Chương trình cho đội ngũ",
    price: "Báo giá theo yêu cầu",
    priceNote: "Điều chỉnh theo quy mô đội ngũ và lịch làm việc của bạn.",
    included: [
      "Nhóm nhỏ, để ai cũng được nói",
      "Học định kỳ tại chỗ, sắp xếp theo ca",
      "Tài liệu dựa trên tiêu chuẩn riêng của khách sạn",
      "Báo cáo tiến bộ hằng tháng",
      "Chứng từ thanh toán cho bộ phận kế toán",
    ],
    teacherTitle: "Giáo viên của bạn",
    teacherBio:
      "Tôi là Barry Devine, giáo viên tiếng Anh bản ngữ có chứng chỉ sư phạm PGCE, với 17 năm giảng dạy tại tám quốc gia, trong đó có Việt Nam, cùng bằng Khoa học Máy tính và Kinh doanh. Tôi đã dạy học sinh, sinh viên và người đi làm, và tập trung vào thứ tiếng Anh mà mọi người thực sự dùng trong công việc.",
    moreAbout: "Tìm hiểu thêm về tôi →",
    quoteCaption: "Thuy, học viên từ năm 2022",
    finalTitle: "Học thử miễn phí một buổi cùng đội ngũ của bạn",
    finalText:
      "Hãy cho tôi biết tên khách sạn và số lượng nhân viên, tôi sẽ đến dạy một buổi miễn phí để bạn trải nghiệm trước khi quyết định.",
  },
};
