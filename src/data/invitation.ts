export interface DefenseDetails {
  greetingLine1: string;
  greetingLine2: string;
  inviteHeader: string;
  inviteSubHeader: string;
  titleLine1: string;
  titleLine2: string;
  majorLabel: string;
  major: string;
  candidateLabel: string;
  candidateName: string;
  scheduleIntro: string;
  timeAndDay: string;
  monthLabel: string;
  dayNumber: string;
  yearLabel: string;
  venueIntro: string;
  roomAndBuilding: string;
  university: string;
  fullVenueText: string;
  closingNote: string;
}

export const DEFENSE_DETAILS: DefenseDetails = {
  greetingLine1: "Trân Trọng",
  greetingLine2: "Kính Mời",
  inviteHeader: "THÂN MỜI",
  inviteSubHeader: "ĐẾN THAM DỰ BUỔI",
  titleLine1: "BẢO VỆ LUẬN VĂN",
  titleLine2: "THẠC SĨ",
  majorLabel: "Ngành",
  major: "Văn học",
  candidateLabel: "Học viên",
  candidateName: "Đàm Thị Phương Thảo",
  scheduleIntro: "BUỔI BẢO VỆ ĐƯỢC TỔ CHỨC VÀO",
  timeAndDay: "8:00 AM, THỨ HAI",
  monthLabel: "THÁNG 12",
  dayNumber: "28",
  yearLabel: "NĂM 2026",
  venueIntro: "Tổ chức tại",
  roomAndBuilding: "PHÒNG 302, NHÀ E",
  university: "Trường Đại học KHXH và Nhân văn",
  fullVenueText:
    "Bảo vệ Luận văn Thạc sĩ - Ngành Văn học | Học viên: Đàm Thị Phương Thảo | 8:00 AM, ngày 28/12/2026 | Phòng 302, Nhà E, Trường Đại học KHXH và Nhân văn",
  closingNote: "Sự hiện diện của Quý Thầy Cô, anh chị và bạn bè là niềm vinh dự lớn của Thảo.",
};

export type ThemeId = "han-lam" | "van-ban" | "thu-tich";

export interface ThemeConfig {
  id: ThemeId;
  queryValue: string;
  shortLabel: string;
  subtitle: string;
  isLightCard: boolean;
  // Ambient page backdrop outside the 9:16 card
  pageBg: string;
  switcherBg: string;
  switcherBorder: string;
  switcherText: string;
  switcherActiveBg: string;
  switcherActiveText: string;
  // Envelope & Card assets
  envelopeImage: string;
  envelopeTint: string;
  envelopeBaseColor: string;
  envelopeBorderHighlight: string;
  waxSealImage: string;
  waxSealHalo: string;
  cardImage: string;
  cardBaseColor: string;
  // Typography classes
  displayFontClass: string;
  scriptFontClass: string;
  scriptSizeClass: string;
  sansFontClass: string;
  bottomScrim: string;
  // Color tokens inside the card (strictly single-accent per theme!)
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentColor: string;
  ruleColor: string;
  greetingColor: string;
  // Interactive action buttons on the opened card
  buttonBg: string;
  buttonText: string;
  buttonBorder: string;
  buttonHoverBg: string;
  // Closed-state cue over envelope
  cueTextColor: string;
  cueSubtleBg: string;
  // Card frame ring
  cardFrameShadow: string;
  cardInnerBorder: string;
}

export const THEMES: ThemeConfig[] = [
  {
    id: "han-lam",
    queryValue: "1",
    shortLabel: "Bản 1: Hàn Lâm",
    subtitle: "Xanh Đêm & Bạc",
    isLightCard: false,
    pageBg: "#0B111C",
    switcherBg: "rgba(19, 29, 46, 0.85)",
    switcherBorder: "rgba(199, 208, 223, 0.18)",
    switcherText: "#B9C5D8",
    switcherActiveBg: "#E6ECF5",
    switcherActiveText: "#101928",
    envelopeImage: "./assets/paper-indigo.jpg",
    envelopeTint: "rgba(14, 24, 42, 0.12)",
    envelopeBaseColor: "#131D2E",
    envelopeBorderHighlight: "rgba(216, 226, 242, 0.24)",
    waxSealImage: "./assets/seal-silver.png",
    waxSealHalo: "rgba(205, 218, 238, 0.42)",
    cardImage: "./assets/card-indigo.jpg",
    cardBaseColor: "#131D2E",
    displayFontClass: "font-cormorant",
    scriptFontClass: "font-corinthia",
    scriptSizeClass: "text-[36px] sm:text-[41px]",
    sansFontClass: "font-be-vietnam",
    bottomScrim: "linear-gradient(180deg, transparent 0%, rgba(19,29,46,0.35) 100%)",
    textPrimary: "#F2F5FA",
    textSecondary: "#CFD9E8",
    textMuted: "#9BAAC2",
    accentColor: "#D8E2F2",
    ruleColor: "rgba(216, 226, 242, 0.34)",
    greetingColor: "#F5F8FD",
    buttonBg: "rgba(242, 245, 250, 0.08)",
    buttonText: "#F2F5FA",
    buttonBorder: "rgba(216, 226, 242, 0.28)",
    buttonHoverBg: "rgba(242, 245, 250, 0.16)",
    cueTextColor: "#E8EEF7",
    cueSubtleBg: "rgba(11, 17, 28, 0.52)",
    cardFrameShadow: "0 28px 80px -20px rgba(4, 8, 16, 0.85)",
    cardInnerBorder: "rgba(216, 226, 242, 0.14)",
  },
  {
    id: "van-ban",
    queryValue: "2",
    shortLabel: "Bản 2: Văn Bản",
    subtitle: "Trắng & Xanh Rừng",
    isLightCard: true,
    pageBg: "#13221C",
    switcherBg: "rgba(22, 42, 34, 0.88)",
    switcherBorder: "rgba(216, 228, 220, 0.18)",
    switcherText: "#C6D7CE",
    switcherActiveBg: "#F4F6F2",
    switcherActiveText: "#163127",
    envelopeImage: "./assets/paper-forest.jpg",
    envelopeTint: "rgba(20, 48, 37, 0.06)",
    envelopeBaseColor: "#1B3B2F",
    envelopeBorderHighlight: "rgba(222, 235, 226, 0.24)",
    waxSealImage: "./assets/seal-ivory.png",
    waxSealHalo: "rgba(244, 246, 240, 0.45)",
    cardImage: "./assets/card-cotton-white.jpg",
    cardBaseColor: "#F6F7F4",
    displayFontClass: "font-eb-garamond",
    scriptFontClass: "font-beau-rivage",
    scriptSizeClass: "text-[34px] sm:text-[39px]",
    sansFontClass: "font-jakarta",
    bottomScrim: "linear-gradient(180deg, transparent 0%, rgba(246,247,244,0.55) 100%)",
    textPrimary: "#183328",
    textSecondary: "#284B3D",
    textMuted: "#516F62",
    accentColor: "#1F4B3A",
    ruleColor: "rgba(24, 51, 40, 0.28)",
    greetingColor: "#183328",
    buttonBg: "rgba(24, 51, 40, 0.06)",
    buttonText: "#183328",
    buttonBorder: "rgba(24, 51, 40, 0.25)",
    buttonHoverBg: "rgba(24, 51, 40, 0.12)",
    cueTextColor: "#F0F4F1",
    cueSubtleBg: "rgba(14, 32, 25, 0.56)",
    cardFrameShadow: "0 28px 80px -20px rgba(6, 16, 12, 0.78)",
    cardInnerBorder: "rgba(24, 51, 40, 0.10)",
  },
  {
    id: "thu-tich",
    queryValue: "3",
    shortLabel: "Bản 3: Thư Tịch",
    subtitle: "Mận Chín & Ngọc Trai",
    isLightCard: false,
    pageBg: "#1F0A12",
    switcherBg: "rgba(50, 17, 29, 0.88)",
    switcherBorder: "rgba(240, 214, 206, 0.18)",
    switcherText: "#DEC2B9",
    switcherActiveBg: "#F6ECE6",
    switcherActiveText: "#2F0F1B",
    envelopeImage: "./assets/paper-mulberry.jpg",
    envelopeTint: "rgba(48, 14, 26, 0.10)",
    envelopeBaseColor: "#3A1422",
    envelopeBorderHighlight: "rgba(242, 218, 208, 0.24)",
    waxSealImage: "./assets/seal-gold.png",
    waxSealHalo: "rgba(232, 202, 152, 0.45)",
    cardImage: "./assets/card-mulberry.jpg",
    cardBaseColor: "#32101D",
    displayFontClass: "font-playfair",
    scriptFontClass: "font-great-vibes",
    scriptSizeClass: "text-[31px] sm:text-[35px]",
    sansFontClass: "font-be-vietnam",
    bottomScrim: "linear-gradient(180deg, transparent 0%, rgba(44,14,26,0.58) 100%)",
    textPrimary: "#F8EFEA",
    textSecondary: "#E5CEC6",
    textMuted: "#C2A198",
    accentColor: "#E8D0C4",
    ruleColor: "rgba(232, 208, 196, 0.34)",
    greetingColor: "#FAF2EE",
    buttonBg: "rgba(248, 239, 234, 0.08)",
    buttonText: "#F8EFEA",
    buttonBorder: "rgba(232, 208, 196, 0.30)",
    buttonHoverBg: "rgba(248, 239, 234, 0.16)",
    cueTextColor: "#F6ECE6",
    cueSubtleBg: "rgba(31, 10, 18, 0.56)",
    cardFrameShadow: "0 28px 80px -20px rgba(14, 3, 7, 0.88)",
    cardInnerBorder: "rgba(232, 208, 196, 0.14)",
  },
];

export function getInitialThemeId(): ThemeId {
  if (typeof window === "undefined") return "han-lam";
  const params = new URLSearchParams(window.location.search);
  const ban = params.get("ban") || params.get("theme");
  const matched = THEMES.find((t) => t.queryValue === ban || t.id === ban);
  return matched ? matched.id : "han-lam";
}
