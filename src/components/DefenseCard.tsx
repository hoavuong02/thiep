import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  CalendarPlus,
  Check,
  Copy,
  EnvelopeSimple,
  GraduationCap,
} from "@phosphor-icons/react";
import { DEFENSE_DETAILS, type ThemeConfig } from "../data/invitation";
import { downloadDefenseCalendarEvent } from "../utils/calendar";

interface DefenseCardProps {
  theme: ThemeConfig;
  instant?: boolean;
  onReplay: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function DefenseCard({
  theme,
  instant = false,
  onReplay,
}: DefenseCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = Boolean(prefersReducedMotion || instant);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DEFENSE_DETAILS.fullVenueText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = DEFENSE_DETAILS.fullVenueText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-6 py-6 sm:px-8 sm:py-7 text-center select-text">
      {/* Subtle bottom scrim to keep closing note & action pills razor-legible over corner embossing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 -z-10"
        style={{ background: theme.bottomScrim }}
      />

      {/* Top section: Academic Cap Emblem & Invitation Header */}
      <div className="w-full flex flex-col items-center pt-2 sm:pt-3">
        <motion.div
          initial={skipMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: EASE_OUT_EXPO }}
          className="flex items-center justify-center gap-3 w-full max-w-[220px]"
        >
          <span
            className="h-[1px] flex-1"
            style={{ backgroundColor: theme.ruleColor }}
          />
          <GraduationCap
            size={28}
            weight="light"
            style={{ color: theme.accentColor }}
            aria-hidden="true"
          />
          <span
            className="h-[1px] flex-1"
            style={{ backgroundColor: theme.ruleColor }}
          />
        </motion.div>

        <motion.p
          initial={skipMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
          className={`mt-3 text-sm sm:text-[15px] tracking-[0.26em] uppercase font-medium ${theme.displayFontClass}`}
          style={{ color: theme.textPrimary }}
        >
          {DEFENSE_DETAILS.inviteHeader}
        </motion.p>

        <motion.div
          initial={skipMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="mt-3 h-[1px] w-4/5 max-w-[270px] origin-center"
          style={{ backgroundColor: theme.ruleColor }}
        />
      </div>

      {/* Main Title + Major + Candidate Script Name */}
      <div className="w-full flex flex-col items-center my-auto py-3">
        <motion.p
          initial={skipMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EASE_OUT_EXPO }}
          className={`text-[10.5px] sm:text-[11px] tracking-[0.22em] uppercase ${theme.sansFontClass}`}
          style={{ color: theme.textMuted }}
        >
          {DEFENSE_DETAILS.inviteSubHeader}
        </motion.p>

        <motion.h1
          initial={skipMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.46, ease: EASE_OUT_EXPO }}
          className={`mt-1.5 text-[21px] sm:text-[24px] font-semibold tracking-[0.06em] leading-[1.25] ${theme.displayFontClass}`}
          style={{ color: theme.textPrimary }}
        >
          <span className="block">{DEFENSE_DETAILS.titleLine1}</span>
          <span className="block">{DEFENSE_DETAILS.titleLine2}</span>
        </motion.h1>

        <motion.p
          initial={skipMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.56, ease: EASE_OUT_EXPO }}
          className={`mt-1.5 text-xs sm:text-[13px] tracking-[0.14em] uppercase ${theme.sansFontClass}`}
          style={{ color: theme.textSecondary }}
        >
          {DEFENSE_DETAILS.majorLabel}: {DEFENSE_DETAILS.major}
        </motion.p>

        {/* Candidate Name with left-to-right calligraphy write-on reveal */}
        <div className="mt-3 sm:mt-4 w-full flex flex-col items-center">
          <motion.span
            initial={skipMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.66 }}
            className={`text-[10px] sm:text-[10.5px] tracking-[0.2em] uppercase ${theme.sansFontClass}`}
            style={{ color: theme.textMuted }}
          >
            {DEFENSE_DETAILS.candidateLabel}
          </motion.span>

          <motion.div
            initial={
              skipMotion
                ? false
                : { clipPath: "inset(0 100% 0 0)", opacity: 0.25 }
            }
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
            transition={{
              duration: 1.35,
              delay: 0.74,
              ease: [0.22, 0.75, 0.3, 1],
            }}
            className="w-full px-1 py-0.5 flex justify-center"
          >
            <p
              className={`${theme.scriptFontClass} ${theme.scriptSizeClass} leading-[1.35] pb-1 font-normal whitespace-nowrap`}
              style={{ color: theme.accentColor }}
            >
              {DEFENSE_DETAILS.candidateName}
            </p>
          </motion.div>
        </div>

        {/* Date & Time Centerpiece (inspired by reference graduation card) */}
        <motion.div
          initial={skipMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.15, ease: EASE_OUT_EXPO }}
          className="mt-2 sm:mt-3 w-full max-w-[300px] flex flex-col items-center"
        >
          <p
            className={`text-[10px] sm:text-[10.5px] tracking-[0.18em] uppercase ${theme.sansFontClass}`}
            style={{ color: theme.textMuted }}
          >
            {DEFENSE_DETAILS.scheduleIntro}
          </p>
          <p
            className={`mt-1 text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase ${theme.sansFontClass}`}
            style={{ color: theme.textPrimary }}
          >
            {DEFENSE_DETAILS.timeAndDay}
          </p>

          <div className="mt-3 w-full grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div
              className="py-1.5 text-center"
              style={{
                borderTop: `1px solid ${theme.ruleColor}`,
                borderBottom: `1px solid ${theme.ruleColor}`,
              }}
            >
              <span
                className={`text-[11px] sm:text-xs tracking-[0.16em] uppercase font-medium ${theme.sansFontClass}`}
                style={{ color: theme.textSecondary }}
              >
                {DEFENSE_DETAILS.monthLabel}
              </span>
            </div>

            <span
              className={`${theme.displayFontClass} text-[44px] sm:text-[52px] leading-none font-normal tracking-tight px-1`}
              style={{ color: theme.textPrimary }}
            >
              {DEFENSE_DETAILS.dayNumber}
            </span>

            <div
              className="py-1.5 text-center"
              style={{
                borderTop: `1px solid ${theme.ruleColor}`,
                borderBottom: `1px solid ${theme.ruleColor}`,
              }}
            >
              <span
                className={`text-[11px] sm:text-xs tracking-[0.16em] uppercase font-medium ${theme.sansFontClass}`}
                style={{ color: theme.textSecondary }}
              >
                {DEFENSE_DETAILS.yearLabel}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Venue Block */}
        <motion.div
          initial={skipMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.38, ease: EASE_OUT_EXPO }}
          className="mt-4 sm:mt-5 w-full max-w-[310px] flex flex-col items-center"
        >
          <p
            className={`text-xs italic ${theme.displayFontClass}`}
            style={{ color: theme.textMuted }}
          >
            {DEFENSE_DETAILS.venueIntro}
          </p>
          <p
            className={`mt-1 text-base sm:text-[18px] font-semibold tracking-[0.08em] uppercase ${theme.displayFontClass}`}
            style={{ color: theme.textPrimary }}
          >
            {DEFENSE_DETAILS.roomAndBuilding}
          </p>
          <p
            className={`mt-1 text-xs sm:text-[13px] leading-relaxed font-normal ${theme.sansFontClass}`}
            style={{ color: theme.textSecondary }}
          >
            {DEFENSE_DETAILS.university}
          </p>
        </motion.div>
      </div>

      {/* Footer note & utility actions */}
      <motion.div
        initial={skipMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 1.62, ease: EASE_OUT_EXPO }}
        className="w-full flex flex-col items-center pb-1"
      >
        <p
          className={`max-w-[270px] text-[11.5px] sm:text-xs italic leading-relaxed ${theme.displayFontClass}`}
          style={{ color: theme.textMuted }}
        >
          {DEFENSE_DETAILS.closingNote}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={downloadDefenseCalendarEvent}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wide backdrop-blur-sm transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-current active:scale-[0.97] whitespace-nowrap ${theme.sansFontClass}`}
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: `1px solid ${theme.buttonBorder}`,
            }}
          >
            <CalendarPlus size={14} weight="regular" aria-hidden="true" />
            <span>Thêm lịch</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wide backdrop-blur-sm transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-current active:scale-[0.97] whitespace-nowrap ${theme.sansFontClass}`}
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: `1px solid ${theme.buttonBorder}`,
            }}
          >
            {copied ? (
              <Check size={14} weight="regular" aria-hidden="true" />
            ) : (
              <Copy size={14} weight="regular" aria-hidden="true" />
            )}
            <span>{copied ? "Đã sao chép" : "Sao chép"}</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wide backdrop-blur-sm transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-current active:scale-[0.97] whitespace-nowrap ${theme.sansFontClass}`}
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
              border: `1px solid ${theme.buttonBorder}`,
            }}
          >
            <EnvelopeSimple size={14} weight="regular" aria-hidden="true" />
            <span>Mở lại</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
