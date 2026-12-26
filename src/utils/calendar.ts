export function downloadDefenseCalendarEvent(): void {
  // 28/12/2026 08:00 AM - 10:00 AM Asia/Ho_Chi_Minh (UTC+7)
  // UTC equivalents: 20261228T010000Z - 20261228T030000Z
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Thiep Moi Bao Ve Luan Van Thac Si//VI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:bao-ve-luan-van-dam-thi-phuong-thao-20261228@ussh",
    "DTSTAMP:20261226T100000Z",
    "DTSTART:20261228T010000Z",
    "DTEND:20261228T030000Z",
    "SUMMARY:Bảo vệ Luận văn Thạc sĩ - Đàm Thị Phương Thảo (Ngành Văn học)",
    "LOCATION:Phòng 302, Nhà E, Trường Đại học KHXH và Nhân văn",
    "DESCRIPTION:Trân trọng kính mời tham dự buổi Bảo vệ Luận văn Thạc sĩ ngành Văn học của học viên Đàm Thị Phương Thảo. Thời gian: 8:00 AM, Thứ Hai ngày 28/12/2026. Địa điểm: Phòng 302, Nhà E, Trường Đại học KHXH và Nhân văn.",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Bao-ve-luan-van-Dam-Thi-Phuong-Thao.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
