export interface GuestPersonalization {
  salutation: string;
  guestName: string;
  closingNote: string;
}

export const DEFAULT_PERSONALIZATION: GuestPersonalization = {
  salutation: "Kính mời cô",
  guestName: "",
  closingNote: "Sự hiện diện của quý thầy cô là niềm vinh dự lớn của em.",
};

export const SALUTATION_PRESETS = [
  "Kính mời cô",
  "Kính mời thầy",
  "Kính mời quý thầy cô",
  "Thân mời chị",
  "Thân mời anh",
  "Thân mời bạn",
];

export const CLOSING_PRESETS = [
  "Sự hiện diện của quý thầy cô là niềm vinh dự lớn của em.",
  "Sự hiện diện của cô là niềm vinh dự lớn của em.",
  "Sự hiện diện của thầy là niềm vinh dự lớn của em.",
  "Sự hiện diện của anh/chị là niềm vinh dự lớn của em.",
  "Sự hiện diện của bạn là niềm vui lớn của Thảo.",
];

export interface DefenseDetails {
  greetingLine1: string;
  greetingLine2: string;
  inviteSubHeader: string;
  titleLine1: string;
  titleLine2: string;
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
}

export const DEFENSE_DETAILS: DefenseDetails = {
  greetingLine1: "Trân Trọng",
  greetingLine2: "Kính Mời",
  inviteSubHeader: "ĐẾN THAM DỰ",
  titleLine1: "LỄ BẢO VỆ",
  titleLine2: "LUẬN VĂN THẠC SĨ",
  candidateLabel: "Học viên",
  candidateName: "Đàm Thị Phương Thảo",
  scheduleIntro: "LỄ BẢO VỆ ĐƯỢC TỔ CHỨC VÀO",
  timeAndDay: "8:00 AM, THỨ HAI",
  monthLabel: "THÁNG 12",
  dayNumber: "28",
  yearLabel: "NĂM 2026",
  venueIntro: "Tổ chức tại",
  roomAndBuilding: "PHÒNG 302, NHÀ E",
  university: "Trường Đại học KHXH và Nhân văn",
  fullVenueText:
    "Lễ bảo vệ Luận văn Thạc sĩ - Học viên: Đàm Thị Phương Thảo | 8:00 AM, Thứ Hai ngày 28/12/2026 | Phòng 302, Nhà E, Trường Đại học KHXH và Nhân văn",
};

export interface ThemeConfig {
  id: string;
  pageBg: string;
  envelopeImage: string;
  envelopeTint: string;
  envelopeBaseColor: string;
  envelopeBorderHighlight: string;
  waxSealImage: string;
  waxSealHalo: string;
  cardImage: string;
  cardBaseColor: string;
  displayFontClass: string;
  scriptFontClass: string;
  scriptSizeClass: string;
  sansFontClass: string;
  bottomScrim: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentColor: string;
  ruleColor: string;
  greetingColor: string;
  buttonBg: string;
  buttonText: string;
  buttonBorder: string;
  cueTextColor: string;
  cueSubtleBg: string;
  cardFrameShadow: string;
  cardInnerBorder: string;
}

// Locked Theme: Bản Văn Bản (Phong bì xanh lá rừng, mở ra thiệp giấy bông trắng chữ xanh rừng)
export const ACTIVE_THEME: ThemeConfig = {
  id: "van-ban",
  pageBg: "#13221C",
  envelopeImage: "./assets/paper-forest.jpg",
  envelopeTint: "rgba(20, 48, 37, 0.06)",
  envelopeBaseColor: "#1B3B2F",
  envelopeBorderHighlight: "rgba(222, 235, 226, 0.28)",
  waxSealImage: "./assets/seal-ivory.png",
  waxSealHalo: "rgba(244, 246, 240, 0.48)",
  cardImage: "./assets/card-cotton-white.jpg",
  cardBaseColor: "#F6F7F4",
  displayFontClass: "font-eb-garamond",
  scriptFontClass: "font-beau-rivage",
  scriptSizeClass: "text-[36px] sm:text-[42px]",
  sansFontClass: "font-jakarta",
  bottomScrim:
    "linear-gradient(180deg, transparent 0%, rgba(246,247,244,0.6) 100%)",
  textPrimary: "#183328",
  textSecondary: "#284B3D",
  textMuted: "#516F62",
  accentColor: "#1F4B3A",
  ruleColor: "rgba(24, 51, 40, 0.28)",
  greetingColor: "#183328",
  buttonBg: "rgba(24, 51, 40, 0.06)",
  buttonText: "#183328",
  buttonBorder: "rgba(24, 51, 40, 0.25)",
  cueTextColor: "#F0F4F1",
  cueSubtleBg: "rgba(14, 32, 25, 0.58)",
  cardFrameShadow: "0 28px 80px -20px rgba(6, 16, 12, 0.78)",
  cardInnerBorder: "rgba(24, 51, 40, 0.10)",
};

export function isCreatorMode(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return (
    params.has("tao-thiep") ||
    params.has("admin") ||
    params.has("edit") ||
    window.location.hash === "#tao-thiep"
  );
}

export function getPersonalizationFromUrl(): GuestPersonalization {
  if (typeof window === "undefined") return DEFAULT_PERSONALIZATION;
  const params = new URLSearchParams(window.location.search);
  const rawSalutation = (params.get("m") || params.get("loi-moi") || "").trim();
  const rawGuestName = (params.get("t") || params.get("khach") || "").trim();
  const rawClosing = (params.get("c") || params.get("loi-ket") || "").trim();

  return {
    salutation: rawSalutation || DEFAULT_PERSONALIZATION.salutation,
    guestName: rawGuestName,
    closingNote: rawClosing || DEFAULT_PERSONALIZATION.closingNote,
  };
}

export function buildPersonalizedUrl(p: GuestPersonalization): string {
  const base =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "https://hoavuong02.github.io/thiep-moi-luan-van-thac-si/";

  const url = new URL(base);
  const salutation = p.salutation.trim();
  const guestName = p.guestName.trim();
  const closingNote = p.closingNote.trim();

  if (salutation && salutation !== DEFAULT_PERSONALIZATION.salutation) {
    url.searchParams.set("m", salutation);
  }
  if (guestName) {
    url.searchParams.set("t", guestName);
  }
  if (closingNote && closingNote !== DEFAULT_PERSONALIZATION.closingNote) {
    url.searchParams.set("c", closingNote);
  }

  return url.toString();
}
