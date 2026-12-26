import { useEffect, useMemo, useState } from "react";
import {
  ArrowSquareOut,
  Check,
  Copy,
  LinkSimple,
  Plus,
  Sparkle,
  Trash,
} from "@phosphor-icons/react";
import {
  ACTIVE_THEME,
  CLOSING_PRESETS,
  DEFAULT_PERSONALIZATION,
  SALUTATION_PRESETS,
  buildPersonalizedUrl,
  type GuestPersonalization,
} from "../data/invitation";
import { DefenseCard } from "./DefenseCard";

interface SavedInvite {
  id: string;
  salutation: string;
  guestName: string;
  closingNote: string;
  url: string;
  shortUrl?: string;
  createdAt: number;
}

const STORAGE_KEY = "thao_thesis_saved_invites_v2";
const SHORT_CACHE_KEY = "thao_thesis_short_urls_v1";

function loadSavedInvites(): SavedInvite[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadShortCache(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(SHORT_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function shortenWithIsGd(longUrl: string): Promise<string | null> {
  // Only shorten public https URLs (is.gd rejects localhost/127.0.0.1)
  if (!longUrl.startsWith("https://")) return null;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 4500);
  try {
    const endpoint = `https://is.gd/create.php?format=json&url=${encodeURIComponent(
      longUrl
    )}`;
    const res = await fetch(endpoint, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as { shorturl?: string };
    return data.shorturl || null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

export function CreatorStudio() {
  const [salutation, setSalutation] = useState(
    DEFAULT_PERSONALIZATION.salutation
  );
  const [guestName, setGuestName] = useState("");
  const [closingNote, setClosingNote] = useState(
    DEFAULT_PERSONALIZATION.closingNote
  );
  const [copiedMain, setCopiedMain] = useState(false);
  const [shortening, setShortening] = useState(false);
  const [copiedItemId, setCopiedItemId] = useState<string | null>(null);
  const [savedInvites, setSavedInvites] = useState<SavedInvite[]>(() =>
    loadSavedInvites()
  );
  const [shortCache, setShortCache] = useState<Record<string, string>>(() =>
    loadShortCache()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedInvites));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [savedInvites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORT_CACHE_KEY, JSON.stringify(shortCache));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [shortCache]);

  const personalization: GuestPersonalization = useMemo(
    () => ({
      salutation: salutation.trim() || DEFAULT_PERSONALIZATION.salutation,
      guestName: guestName.trim(),
      closingNote: closingNote.trim() || DEFAULT_PERSONALIZATION.closingNote,
    }),
    [salutation, guestName, closingNote]
  );

  const directUrl = useMemo(
    () => buildPersonalizedUrl(personalization),
    [personalization]
  );

  const cachedShortUrl = shortCache[directUrl];
  const displayUrl = cachedShortUrl || directUrl;

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const saveEntry = (urlToSave: string, resolvedShort?: string) => {
    setSavedInvites((prev) => {
      const filtered = prev.filter((item) => item.url !== urlToSave);
      const entry: SavedInvite = {
        id: `${Date.now()}`,
        salutation: personalization.salutation,
        guestName: personalization.guestName,
        closingNote: personalization.closingNote,
        url: urlToSave,
        shortUrl: resolvedShort,
        createdAt: Date.now(),
      };
      return [entry, ...filtered].slice(0, 30);
    });
  };

  const handleCreateShortAndCopy = async () => {
    setShortening(true);
    let finalUrl = cachedShortUrl || directUrl;
    let resolvedShort = cachedShortUrl;

    // Only call is.gd when there is a personalized query param (?k=...) and not cached yet
    if (!resolvedShort && directUrl.includes("?k=")) {
      const generated = await shortenWithIsGd(directUrl);
      if (generated) {
        resolvedShort = generated;
        finalUrl = generated;
        setShortCache((prev) => ({ ...prev, [directUrl]: generated }));
      }
    }

    setShortening(false);
    await copyText(finalUrl);
    setCopiedMain(true);
    window.setTimeout(() => setCopiedMain(false), 2600);
    saveEntry(directUrl, resolvedShort);
  };

  const handleCopySaved = async (item: SavedInvite) => {
    await copyText(item.shortUrl || item.url);
    setCopiedItemId(item.id);
    window.setTimeout(() => setCopiedItemId(null), 2000);
  };

  const handleDeleteSaved = (id: string) => {
    setSavedInvites((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetForNextGuest = () => {
    setGuestName("");
    setCopiedMain(false);
  };

  return (
    <div
      className="min-h-[100dvh] w-full px-4 py-6 sm:px-6 sm:py-8 font-jakarta"
      style={{ backgroundColor: ACTIVE_THEME.pageBg, color: "#F2F5F3" }}
    >
      <div className="max-w-5xl mx-auto">
        <header className="mb-6 sm:mb-8">
          <h1 className="font-eb-garamond text-2xl sm:text-3xl font-medium tracking-wide text-[#F4F7F4]">
            Tạo Thiệp Mời Theo Tên Khách
          </h1>
          <p className="mt-1.5 text-sm text-[#B7C9C0] max-w-[62ch]">
            Nhập lời xưng hô và tên từng khách mời, xem trước trực tiếp rồi bấm tạo link siêu gọn để gửi qua Zalo hoặc Messenger. Khách mở link sẽ chỉ thấy tấm thiệp sạch đẹp.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_395px] gap-6 lg:gap-8 items-start">
          {/* Left Column: Form + Generated Short Link + History */}
          <div className="flex flex-col gap-5">
            <section
              className="rounded-2xl p-5 sm:p-6"
              style={{
                backgroundColor: "rgba(25, 51, 41, 0.72)",
                border: "1px solid rgba(214, 230, 222, 0.16)",
              }}
            >
              {/* Field 1: Salutation */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="salutation-input"
                  className="text-xs font-medium tracking-wide uppercase text-[#CFE0D7]"
                >
                  Lời mời / Xưng hô
                </label>
                <input
                  id="salutation-input"
                  type="text"
                  value={salutation}
                  onChange={(e) => setSalutation(e.target.value)}
                  placeholder="Kính mời cô"
                  className="w-full rounded-xl px-3.5 py-2.5 text-sm text-[#F6F9F7] placeholder:text-[#8CA59A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E6DE]"
                  style={{
                    backgroundColor: "rgba(12, 26, 20, 0.65)",
                    border: "1px solid rgba(214, 230, 222, 0.24)",
                  }}
                />
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {SALUTATION_PRESETS.map((preset) => {
                    const active = salutation.trim() === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSalutation(preset)}
                        className="rounded-full px-3 py-1 text-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        style={{
                          backgroundColor: active
                            ? "#F2F6F3"
                            : "rgba(242, 246, 243, 0.08)",
                          color: active ? "#142B22" : "#D5E4DC",
                          border: "1px solid rgba(214, 230, 222, 0.2)",
                        }}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 2: Guest Name */}
              <div className="mt-5 flex flex-col gap-2">
                <label
                  htmlFor="guest-name-input"
                  className="text-xs font-medium tracking-wide uppercase text-[#CFE0D7]"
                >
                  Tên khách mời (để trống nếu không cần ghi tên riêng)
                </label>
                <div className="flex gap-2">
                  <input
                    id="guest-name-input"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Thị Minh Hương"
                    className="flex-1 rounded-xl px-3.5 py-2.5 text-sm text-[#F6F9F7] placeholder:text-[#8CA59A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E6DE]"
                    style={{
                      backgroundColor: "rgba(12, 26, 20, 0.65)",
                      border: "1px solid rgba(214, 230, 222, 0.24)",
                    }}
                  />
                  {guestName && (
                    <button
                      type="button"
                      onClick={handleResetForNextGuest}
                      className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-[#D5E4DC] cursor-pointer hover:bg-white/10 transition-colors whitespace-nowrap"
                      style={{
                        border: "1px solid rgba(214, 230, 222, 0.22)",
                      }}
                    >
                      <Plus size={14} weight="regular" aria-hidden="true" />
                      <span>Khách mới</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Field 3: Closing Note */}
              <div className="mt-5 flex flex-col gap-2">
                <label
                  htmlFor="closing-note-input"
                  className="text-xs font-medium tracking-wide uppercase text-[#CFE0D7]"
                >
                  Dòng lời kết cuối thiệp
                </label>
                <textarea
                  id="closing-note-input"
                  rows={2}
                  value={closingNote}
                  onChange={(e) => setClosingNote(e.target.value)}
                  className="w-full rounded-xl px-3.5 py-2.5 text-sm text-[#F6F9F7] placeholder:text-[#8CA59A] resize-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7E6DE]"
                  style={{
                    backgroundColor: "rgba(12, 26, 20, 0.65)",
                    border: "1px solid rgba(214, 230, 222, 0.24)",
                  }}
                />
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {CLOSING_PRESETS.map((preset) => {
                    const active = closingNote.trim() === preset;
                    const shortChip = preset
                      .replace("Sự hiện diện của ", "")
                      .replace(" là niềm vinh dự lớn của em.", "")
                      .replace(" là niềm vui lớn của Thảo.", "");
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setClosingNote(preset)}
                        className="rounded-full px-3 py-1 text-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        style={{
                          backgroundColor: active
                            ? "#F2F6F3"
                            : "rgba(242, 246, 243, 0.08)",
                          color: active ? "#142B22" : "#D5E4DC",
                          border: "1px solid rgba(214, 230, 222, 0.2)",
                        }}
                      >
                        Mẫu: {shortChip}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generated Link & Action Buttons */}
              <div
                className="mt-6 pt-5 flex flex-col gap-3"
                style={{ borderTop: "1px solid rgba(214, 230, 222, 0.14)" }}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#B7C9C0]">
                  <span className="inline-flex items-center gap-1.5">
                    <LinkSimple size={15} weight="regular" aria-hidden="true" />
                    <span>
                      {cachedShortUrl
                        ? "Link siêu gọn đã sẵn sàng gửi khách:"
                        : "Đường link gửi khách (bấm nút dưới để tự rút gọn):"}
                    </span>
                  </span>
                </div>

                <div
                  className="rounded-xl px-3.5 py-2.5 text-xs text-[#DCE9E2] break-all select-all"
                  style={{
                    backgroundColor: "rgba(10, 22, 17, 0.72)",
                    border: "1px solid rgba(214, 230, 222, 0.16)",
                  }}
                >
                  {displayUrl}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={shortening}
                    onClick={handleCreateShortAndCopy}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-transform active:scale-[0.98] disabled:opacity-70 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    style={{
                      backgroundColor: "#F4F7F4",
                      color: "#142B22",
                    }}
                  >
                    {copiedMain ? (
                      <Check size={16} weight="bold" aria-hidden="true" />
                    ) : shortening ? (
                      <Sparkle size={16} weight="regular" aria-hidden="true" />
                    ) : (
                      <Copy size={16} weight="regular" aria-hidden="true" />
                    )}
                    <span>
                      {shortening
                        ? "Đang rút gọn link..."
                        : copiedMain
                        ? "Đã sao chép link gọn"
                        : "Tạo & sao chép link gọn"}
                    </span>
                  </button>

                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 active:scale-[0.98] whitespace-nowrap"
                    style={{
                      color: "#E8F0EC",
                      border: "1px solid rgba(214, 230, 222, 0.3)",
                    }}
                  >
                    <ArrowSquareOut
                      size={16}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span>Mở thử thiệp</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Saved History List */}
            {savedInvites.length > 0 && (
              <section
                className="rounded-2xl p-5"
                style={{
                  backgroundColor: "rgba(25, 51, 41, 0.55)",
                  border: "1px solid rgba(214, 230, 222, 0.14)",
                }}
              >
                <h2 className="text-xs font-medium tracking-wide uppercase text-[#CFE0D7] mb-3">
                  Danh sách link đã tạo ({savedInvites.length})
                </h2>
                <ul className="flex flex-col gap-2">
                  {savedInvites.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5"
                      style={{
                        backgroundColor: "rgba(12, 26, 20, 0.52)",
                        border: "1px solid rgba(214, 230, 222, 0.12)",
                      }}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F4F7F4] truncate">
                          {item.salutation}
                          {item.guestName ? ` ${item.guestName}` : ""}
                        </p>
                        <p className="text-[11px] text-[#9BB2A7] truncate mt-0.5">
                          {item.shortUrl || item.url}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopySaved(item)}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors hover:bg-white/15 whitespace-nowrap"
                          style={{
                            backgroundColor: "rgba(244, 247, 244, 0.1)",
                            color: "#EEF4F1",
                          }}
                        >
                          {copiedItemId === item.id ? (
                            <Check size={13} weight="bold" aria-hidden="true" />
                          ) : (
                            <Copy size={13} weight="regular" aria-hidden="true" />
                          )}
                          <span>
                            {copiedItemId === item.id ? "Đã chép" : "Chép link"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSaved(item.id)}
                          aria-label="Xóa khỏi danh sách"
                          className="inline-flex items-center justify-center rounded-full p-1.5 text-[#A5BBB0] hover:text-white hover:bg-white/10 cursor-pointer transition-colors"
                        >
                          <Trash size={14} weight="regular" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Right Column: Live Invitation Card Preview */}
          <aside className="flex flex-col items-center lg:sticky lg:top-6">
            <p className="text-xs font-medium tracking-wide uppercase text-[#B7C9C0] mb-2.5">
              Xem trước nội dung thiệp
            </p>
            <div
              className="relative w-full max-w-[395px] h-[720px] rounded-2xl overflow-hidden"
              style={{
                backgroundColor: ACTIVE_THEME.cardBaseColor,
                boxShadow: ACTIVE_THEME.cardFrameShadow,
                border: `1px solid ${ACTIVE_THEME.cardInnerBorder}`,
              }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${ACTIVE_THEME.cardImage})`,
                  backgroundColor: ACTIVE_THEME.cardBaseColor,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-xl"
                style={{ border: `1px solid ${ACTIVE_THEME.cardInnerBorder}` }}
              />
              <DefenseCard
                theme={ACTIVE_THEME}
                personalization={personalization}
                instant
                previewMode
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
