import type { Dictionary } from "./en";

const sharedDetails = [
  "File PNG/JPG độ phân giải cao",
  "Sử dụng cá nhân, phi thương mại (có thể mua thêm quyền thương mại)",
];

const sharedAddons = [
  "Nhân vật phức tạp / nhiều chi tiết, kèm vũ khí hoặc đạo cụ: +50k–300k VND (khoảng +$2–$12)",
  "Background: vẽ theo yêu cầu, báo giá tuỳ nhu cầu của bạn",
  "Sử dụng thương mại: gấp 4 lần giá gốc",
  "Commission riêng tư (không đăng công khai): vui lòng báo trước cho mình",
];

const refNote =
  "Vui lòng gửi reference nhân vật đầy đủ chi tiết — không nhận reference mơ hồ hoặc chỉ mô tả bằng chữ";
const tosNote = "Vui lòng đọc Điều khoản dịch vụ (ToS) của mình trước khi đặt";
const painted =
  "Phong cách tô màu / painting hoàn chỉnh, chú trọng màu sắc, không khí và cách kể chuyện bằng hình ảnh";

export const vi: Dictionary = {
  meta: {
    title: "Chupia — Hoạ sĩ minh hoạ bán tả thực · Đang nhận commission",
    description:
      "Hoạ sĩ digital người Việt (Trường ĐH Mỹ thuật Việt Nam), vẽ tranh minh hoạ bán tả thực hoàn chỉnh. Đang nhận commission: headshot $45, half body $60, full body từ $70.",
    ogTitle: "Chupia — Tranh minh hoạ bán tả thực · Đang nhận commission",
    ogDescription:
      "Nhân vật và khung cảnh được vẽ hoàn chỉnh, chú trọng màu sắc và không khí. Headshot $45 · Half body $60 · Full body $70–100 · Chibi.",
    ogAlt: "Water Spirit của Chupia — đang nhận dự án mới",
  },
  header: {
    backToTop: "Lên đầu trang",
    copyHandle: "Sao chép tên",
    copied: "Đã chép!",
    currency: "Tiền tệ",
    language: "Ngôn ngữ",
    commissionMe: "Đặt commission",
    toDark: "Chuyển sang giao diện tối",
    toLight: "Chuyển sang giao diện sáng",
  },
  profile: {
    bannerAlt: "Water Spirit — tranh banner của Chupia",
    avatarAlt: "Ảnh đại diện của Chupia",
    follow: "Theo dõi trên VGen",
    seeCommissions: "Xem bảng giá commission",
    langCode: "VI",
    intro:
      "Xin chào, mình là Chupia! Mình là hoạ sĩ digital chuyên vẽ tranh minh hoạ bán tả thực hoàn chỉnh.",
    origin: "Hoạ sĩ Việt Nam 🇻🇳",
    story:
      "Mình thổi hồn vào nhân vật và khung cảnh qua những bức tranh được hoàn thiện kỹ lưỡng, chú trọng màu sắc, không khí và cách kể chuyện bằng hình ảnh.",
    aboutMe: "Về mình",
    notice: "Hãy đặt commission hoặc theo dõi để giúp mình được xác minh trên VGen nhé ~",
    status: "Đang nhận dự án mới",
    joined: "Tham gia 11/2026",
    pricingTitle: "Bảng giá commission (USD)",
    pricing: [
      { label: "Headshot", price: "$45", note: "" },
      { label: "Half body", price: "$60", note: "" },
      { label: "Full body", price: "$70–100", note: "tuỳ độ phức tạp" },
    ],
    altHandles: "@chupia hoặc @Totenbito",
    languages: [{ name: "Tiếng Việt", level: "Thành thạo" }],
    languagesTitle: "Ngôn ngữ",
    educationTitle: "Học vấn",
    education: "Trường Đại học Mỹ thuật Việt Nam",
    contactTitle: "Liên hệ",
    phone: "Điện thoại",
    email: "Email",
  },
  tabs: {
    aria: "Các mục",
    commissions: "Commission",
    portfolio: "Tác phẩm",
    about: "Giới thiệu",
  },
  commissions: {
    from: "Từ",
    showDetails: "Bao gồm & chi tiết",
    hideDetails: "Ẩn chi tiết",
    includes: "Bao gồm",
    details: "Chi tiết",
    addons: "Tuỳ chọn thêm",
    important: "Lưu ý",
    startRequest: "Gửi yêu cầu",
    message: "Nhắn tin cho Chupia trên VGen",
    prevImage: "Ảnh trước",
    nextImage: "Ảnh sau",
    showImage: "Xem ảnh {n}",
    sampleAlt: "{title} — mẫu {n}",
    slotsFew: "Chỉ còn {n} slot",
    slotsMany: "Còn {n} slot",
    services: {
      "full-body": {
        title: "Tranh Full Body bán tả thực",
        includes: [
          "Một tranh minh hoạ full body bán tả thực cho một nhân vật",
          painted,
        ],
        details: sharedDetails,
        addons: sharedAddons,
        important: [
          "Giá gốc $70, tối đa $100 tuỳ độ phức tạp — giá cuối cùng sẽ được xác nhận trong báo giá của mình",
          refNote,
          tosNote,
        ],
      },
      "half-body": {
        title: "Tranh Half Body bán tả thực",
        includes: [
          "Một tranh minh hoạ half body bán tả thực cho một nhân vật",
          painted,
        ],
        details: sharedDetails,
        addons: sharedAddons,
        important: [
          "Giá gốc $60 — giá cuối cùng sẽ được xác nhận trong báo giá của mình",
          refNote,
          tosNote,
        ],
      },
      headshot: {
        title: "Headshot bán tả thực",
        includes: [
          "Một tranh headshot (đầu và vai) bán tả thực cho một nhân vật",
          painted,
        ],
        details: sharedDetails,
        addons: sharedAddons,
        important: [
          "Giá gốc $45 — giá cuối cùng sẽ được xác nhận trong báo giá của mình",
          refNote,
          tosNote,
        ],
      },
      chibi: {
        title: "Chibi",
        includes: [
          "1 nhân vật, có tô màu",
          "File PNG độ phân giải cao",
          "Kích thước canvas 2000×2000",
          "Chỉ dùng cho mục đích cá nhân",
        ],
        details: [],
        addons: ["Chibi"],
        important: [],
      },
    },
  },
  portfolio: {
    all: "Tất cả",
    works: "{n} tác phẩm",
    view: "Xem tranh",
    open: "Mở {title}",
  },
  lightbox: {
    close: "Đóng",
    prev: "Tranh trước",
    next: "Tranh sau",
    image: "Ảnh {n}",
  },
  about: {
    eyebrow: "Về mình",
    headingA: "Nhân vật & khung cảnh,",
    headingB: "hoàn thiện trọn vẹn.",
    pricing: "Bảng giá",
    findMe: "Tìm mình tại",
    dialog: "Giới thiệu về Chupia",
    close: "Đóng",
  },
  footer: {
    marquee: [
      "Đang nhận dự án mới",
      "Mở commission",
      "Tranh minh hoạ bán tả thực",
    ],
    eyebrow: "Cùng tạo nên điều gì đó",
    heading: "Thổi hồn cho nhân vật của bạn.",
    request: "Đặt trên VGen",
    seePortfolio: "Xem tác phẩm",
    rights: "Mọi tác phẩm thuộc bản quyền của hoạ sĩ.",
    backToTop: "Lên đầu trang ↑",
  },
};
