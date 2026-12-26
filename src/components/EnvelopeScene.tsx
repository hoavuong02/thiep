import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HandTap } from "@phosphor-icons/react";
import { DEFENSE_DETAILS, type ThemeConfig } from "../data/invitation";
import { DefenseCard } from "./DefenseCard";

export type EnvelopePhase = "closed" | "opening" | "greeting" | "opened";

interface EnvelopeSceneProps {
  theme: ThemeConfig;
}

const FLAP_EASE: [number, number, number, number] = [0.34, 0.06, 0.22, 1];

/**
 * Generates normalized SVG objectBoundingBox scalloped paths for the 4 interlocking envelope flaps.
 * Each triangle edge has smooth scalloped waves matching the TikTok luxury stationery reference.
 */
function buildScallopedEdge(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  scallops: number,
  outwardSign: 1 | -1,
  amplitude = 0.014
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const nx = (-dy / len) * outwardSign;
  const ny = (dx / len) * outwardSign;

  let path = "";
  for (let i = 0; i < scallops; i++) {
    const t0 = i / scallops;
    const tMid = (i + 0.5) / scallops;
    const t1 = (i + 1) / scallops;
    const cx = x1 + dx * tMid + nx * amplitude;
    const cy = y1 + dy * tMid + ny * amplitude;
    const ex = x1 + dx * t1;
    const ey = y1 + dy * t1;
    path += ` Q ${cx.toFixed(4)} ${cy.toFixed(4)} ${ex.toFixed(4)} ${ey.toFixed(4)}`;
    void t0;
  }
  return path;
}

const TOP_FLAP_PATH = `M 0 0 L 1 0 L 1 0.02${buildScallopedEdge(
  1,
  0.02,
  0.5,
  0.525,
  11,
  1,
  0.013
)}${buildScallopedEdge(0.5, 0.525, 0, 0.02, 11, 1, 0.013)} Z`;

const BOTTOM_FLAP_PATH = `M 0 1 L 0 0.98${buildScallopedEdge(
  0,
  0.98,
  0.5,
  0.475,
  11,
  1,
  0.013
)}${buildScallopedEdge(0.5, 0.475, 1, 0.98, 11, 1, 0.013)} L 1 1 Z`;

const LEFT_FLAP_PATH = `M 0 0 L 0.02 0${buildScallopedEdge(
  0.02,
  0,
  0.52,
  0.5,
  11,
  -1,
  0.011
)}${buildScallopedEdge(0.52, 0.5, 0.02, 1, 11, -1, 0.011)} L 0 1 Z`;

const RIGHT_FLAP_PATH = `M 1 0 L 0.98 0${buildScallopedEdge(
  0.98,
  0,
  0.48,
  0.5,
  11,
  1,
  0.011
)}${buildScallopedEdge(0.48, 0.5, 0.98, 1, 11, 1, 0.011)} L 1 1 Z`;

export function EnvelopeScene({ theme }: EnvelopeSceneProps) {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>("closed");
  const [instantOpen, setInstantOpen] = useState(false);
  const [greetingExiting, setGreetingExiting] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleOpen = () => {
    if (phase !== "closed") return;
    clearTimers();
    setInstantOpen(false);
    setGreetingExiting(false);

    if (prefersReducedMotion) {
      setPhase("opened");
      return;
    }

    setPhase("opening");

    // Step 2: Greeting calligraphy writes on as flaps clear the edges
    const tGreeting = window.setTimeout(() => {
      setPhase("greeting");
    }, 1050);

    // Step 3: Greeting wipes out left-to-right (faithful to TikTok timing)
    const tGreetingOut = window.setTimeout(() => {
      setGreetingExiting(true);
    }, 2650);

    // Step 4: Main Thesis Defense card enters
    const tOpened = window.setTimeout(() => {
      setPhase("opened");
      setGreetingExiting(false);
    }, 3250);

    timersRef.current = [tGreeting, tGreetingOut, tOpened];
  };

  const handleInstantView = () => {
    clearTimers();
    setGreetingExiting(false);
    setInstantOpen(true);
    setPhase("opened");
  };

  const handleReplay = () => {
    clearTimers();
    setGreetingExiting(false);
    setInstantOpen(false);
    setPhase("closed");
  };

  const isClosed = phase === "closed";
  const isPartingOrLater = phase !== "closed";

  const topClipId = `clip-top-${uid}`;
  const bottomClipId = `clip-bottom-${uid}`;
  const leftClipId = `clip-left-${uid}`;
  const rightClipId = `clip-right-${uid}`;

  return (
    <div className="flex flex-col items-center w-full px-3 pb-4 sm:px-4 sm:pb-5">
      {/* Shared hidden SVG defining 4 scalloped envelope flap clipPaths */}
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={topClipId} clipPathUnits="objectBoundingBox">
            <path d={TOP_FLAP_PATH} />
          </clipPath>
          <clipPath id={bottomClipId} clipPathUnits="objectBoundingBox">
            <path d={BOTTOM_FLAP_PATH} />
          </clipPath>
          <clipPath id={leftClipId} clipPathUnits="objectBoundingBox">
            <path d={LEFT_FLAP_PATH} />
          </clipPath>
          <clipPath id={rightClipId} clipPathUnits="objectBoundingBox">
            <path d={RIGHT_FLAP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Main 9:16 Luxury Invitation Stage - sized cleanly to fit above the fold on desktop & mobile */}
      <div
        className="relative w-full max-w-[400px] sm:max-w-[395px] h-[min(78dvh,705px)] min-h-[600px] rounded-2xl overflow-hidden transition-shadow duration-500"
        style={{
          backgroundColor: theme.cardBaseColor,
          boxShadow: theme.cardFrameShadow,
          border: `1px solid ${theme.cardInnerBorder}`,
        }}
      >
        {/* LAYER 0: Inner Card Embossed Paper Background (always seated beneath the flaps) */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${theme.cardImage})`,
            backgroundColor: theme.cardBaseColor,
          }}
          initial={false}
          animate={{
            scale: isClosed ? 1.03 : 1,
            opacity: isClosed ? 0.85 : 1,
          }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Subtle inner frame hairline on the card */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 rounded-xl"
          style={{ border: `1px solid ${theme.cardInnerBorder}` }}
          initial={false}
          animate={{ opacity: phase === "closed" ? 0 : 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        />

        {/* LAYER 1: Calligraphic Greeting Sequence ("Trân Trọng / Kính Mời") */}
        <AnimatePresence>
          {phase === "greeting" && (
            <motion.div
              key="greeting-stage"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center px-8 text-center pointer-events-none"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.35 }}
                animate={
                  greetingExiting
                    ? { clipPath: "inset(0 0% 0 100%)", opacity: 0 }
                    : { clipPath: "inset(0 0% 0 0)", opacity: 1 }
                }
                transition={{
                  duration: greetingExiting ? 0.55 : 0.95,
                  ease: [0.25, 0.8, 0.25, 1],
                }}
                className="px-2 py-1"
              >
                <p
                  className={`${theme.scriptFontClass} text-[52px] sm:text-[60px] leading-[1.2] font-normal`}
                  style={{ color: theme.greetingColor }}
                >
                  {DEFENSE_DETAILS.greetingLine1}
                </p>
              </motion.div>

              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.35 }}
                animate={
                  greetingExiting
                    ? { clipPath: "inset(0 0% 0 100%)", opacity: 0 }
                    : { clipPath: "inset(0 0% 0 0)", opacity: 1 }
                }
                transition={{
                  duration: greetingExiting ? 0.55 : 0.95,
                  delay: greetingExiting ? 0.08 : 0.32,
                  ease: [0.25, 0.8, 0.25, 1],
                }}
                className="px-2 py-1 -mt-1"
              >
                <p
                  className={`${theme.scriptFontClass} text-[52px] sm:text-[60px] leading-[1.25] pb-2 font-normal`}
                  style={{ color: theme.greetingColor }}
                >
                  {DEFENSE_DETAILS.greetingLine2}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 2: Main Thesis Defense Card */}
        <AnimatePresence>
          {phase === "opened" && (
            <motion.div
              key="defense-card-stage"
              className="absolute inset-0 z-20"
              initial={{ opacity: instantOpen ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <DefenseCard
                theme={theme}
                instant={instantOpen}
                onReplay={handleReplay}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 3: 4-Flap Scalloped Embossed Envelope + Attached Wax Seal */}
        <div
          className={`absolute inset-0 z-30 ${
            isClosed ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Left Flap */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{
              filter: "drop-shadow(6px 0px 14px rgba(0, 0, 0, 0.42))",
            }}
            initial={false}
            animate={
              isPartingOrLater
                ? { x: "-108%", opacity: 0.2 }
                : { x: "0%", opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 1.15,
              ease: FLAP_EASE,
            }}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                clipPath: `url(#${leftClipId})`,
                backgroundImage: `url(${theme.envelopeImage})`,
                backgroundColor: theme.envelopeBaseColor,
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  background: `linear-gradient(90deg, ${theme.envelopeTint} 0%, rgba(0,0,0,0.28) 100%)`,
                }}
              />
            </div>
          </motion.div>

          {/* Right Flap */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{
              filter: "drop-shadow(-6px 0px 14px rgba(0, 0, 0, 0.42))",
            }}
            initial={false}
            animate={
              isPartingOrLater
                ? { x: "108%", opacity: 0.2 }
                : { x: "0%", opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 1.15,
              ease: FLAP_EASE,
            }}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                clipPath: `url(#${rightClipId})`,
                backgroundImage: `url(${theme.envelopeImage})`,
                backgroundColor: theme.envelopeBaseColor,
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  background: `linear-gradient(270deg, ${theme.envelopeTint} 0%, rgba(0,0,0,0.28) 100%)`,
                }}
              />
            </div>
          </motion.div>

          {/* Bottom Flap */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{
              filter: "drop-shadow(0px -8px 18px rgba(0, 0, 0, 0.46))",
            }}
            initial={false}
            animate={
              isPartingOrLater
                ? { y: "108%", opacity: 0.2 }
                : { y: "0%", opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 1.4,
              delay: prefersReducedMotion ? 0 : 0.06,
              ease: FLAP_EASE,
            }}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                clipPath: `url(#${bottomClipId})`,
                backgroundImage: `url(${theme.envelopeImage})`,
                backgroundColor: theme.envelopeBaseColor,
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(0,0,0,0.16) 0%, rgba(0,0,0,0.02) 50%, rgba(255,255,255,0.06) 100%)",
                }}
              />
            </div>
          </motion.div>

          {/* Top Flap + Attached Wax Seal (rides upward intact like the TikTok video) */}
          <motion.div
            className="absolute inset-0 will-change-transform"
            initial={false}
            animate={
              isPartingOrLater
                ? { y: "-114%", opacity: 0.15 }
                : { y: "0%", opacity: 1 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.25 : 1.5,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: FLAP_EASE,
            }}
          >
            {/* Clipped top flap with physical shadow */}
            <div
              className="absolute inset-0"
              style={{
                filter: "drop-shadow(0px 12px 22px rgba(0, 0, 0, 0.55))",
              }}
            >
              <div
                className="relative w-full h-full bg-cover bg-center overflow-hidden"
                style={{
                  clipPath: `url(#${topClipId})`,
                  backgroundImage: `url(${theme.envelopeImage})`,
                  backgroundColor: theme.envelopeBaseColor,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(0,0,0,0.04) 65%, rgba(0,0,0,0.18) 100%)",
                  }}
                />
                {/* Dynamic light sheen catching embossed relief as top flap lifts */}
                {phase === "opening" && (
                  <div
                    className="animate-flap-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-2/3"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)",
                    }}
                  />
                )}
              </div>
            </div>

            {/* Photorealistic Embossed Wax Seal mounted at the tip of the Top Flap */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative flex items-center justify-center">
                {isClosed && (
                  <span
                    aria-hidden="true"
                    className="animate-seal-pulse pointer-events-none absolute -inset-3 rounded-full blur-md"
                    style={{ backgroundColor: theme.waxSealHalo }}
                  />
                )}
                <motion.img
                  src={theme.waxSealImage}
                  alt="Dấu sáp mở thiệp mời"
                  draggable={false}
                  whileHover={isClosed ? { scale: 1.05 } : undefined}
                  whileTap={isClosed ? { scale: 0.95 } : undefined}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="relative z-10 w-[104px] h-[104px] sm:w-[118px] sm:h-[118px] object-contain select-none"
                  style={{
                    filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.55))",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Subtle tap cue near bottom of closed envelope */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="tap-cue"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-none absolute inset-x-0 bottom-7 flex flex-col items-center gap-2"
              >
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-wider uppercase backdrop-blur-md ${theme.sansFontClass}`}
                  style={{
                    backgroundColor: theme.cueSubtleBg,
                    color: theme.cueTextColor,
                    border: `1px solid ${theme.envelopeBorderHighlight}`,
                  }}
                >
                  <HandTap size={15} weight="regular" aria-hidden="true" />
                  <span>Chạm dấu sáp để mở thiệp</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Full-surface accessible trigger button over the closed envelope so tapping anywhere opens reliably */}
          {isClosed && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              aria-label="Chạm dấu sáp để mở thiệp mời bảo vệ luận văn thạc sĩ"
              className="absolute inset-0 z-40 cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60"
            />
          )}
        </div>
      </div>

      {/* Subtle helper bar directly below the card stage for quick comparison across the 3 versions */}
      <div className="mt-2.5 flex items-center justify-center gap-4 text-xs">
        {isClosed ? (
          <button
            type="button"
            onClick={handleInstantView}
            className={`px-3.5 py-1.5 rounded-full transition-opacity duration-200 hover:opacity-100 opacity-80 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${theme.sansFontClass}`}
            style={{
              color: theme.switcherText,
              border: `1px solid ${theme.switcherBorder}`,
              backgroundColor: theme.switcherBg,
            }}
          >
            Xem nhanh nội dung thiệp
          </button>
        ) : (
          <span
            className={`text-[11px] opacity-65 ${theme.sansFontClass}`}
            style={{ color: theme.switcherText }}
          >
            {phase === "opened"
              ? "Chọn 1 trong 3 nút phía trên để so sánh các phiên bản"
              : "Đang mở thiệp mời..."}
          </span>
        )}
      </div>
    </div>
  );
}
