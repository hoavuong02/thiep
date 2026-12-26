import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HandTap } from "@phosphor-icons/react";
import {
  DEFENSE_DETAILS,
  type GuestPersonalization,
  type ThemeConfig,
} from "../data/invitation";
import { DefenseCard } from "./DefenseCard";

export type EnvelopePhase = "closed" | "opening" | "greeting" | "opened";

interface EnvelopeSceneProps {
  theme: ThemeConfig;
  personalization: GuestPersonalization;
}

const FLAP_EASE: [number, number, number, number] = [0.34, 0.06, 0.22, 1];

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
    const tMid = (i + 0.5) / scallops;
    const t1 = (i + 1) / scallops;
    const cx = x1 + dx * tMid + nx * amplitude;
    const cy = y1 + dy * tMid + ny * amplitude;
    const ex = x1 + dx * t1;
    const ey = y1 + dy * t1;
    path += ` Q ${cx.toFixed(4)} ${cy.toFixed(4)} ${ex.toFixed(4)} ${ey.toFixed(4)}`;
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

export function EnvelopeScene({
  theme,
  personalization,
}: EnvelopeSceneProps) {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<EnvelopePhase>("closed");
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
    setGreetingExiting(false);

    if (prefersReducedMotion) {
      setPhase("opened");
      return;
    }

    setPhase("opening");

    const tGreeting = window.setTimeout(() => {
      setPhase("greeting");
    }, 1050);

    const tGreetingOut = window.setTimeout(() => {
      setGreetingExiting(true);
    }, 2650);

    const tOpened = window.setTimeout(() => {
      setPhase("opened");
      setGreetingExiting(false);
    }, 3250);

    timersRef.current = [tGreeting, tGreetingOut, tOpened];
  };

  const handleReplay = () => {
    clearTimers();
    setGreetingExiting(false);
    setPhase("closed");
  };

  const isClosed = phase === "closed";
  const isPartingOrLater = phase !== "closed";
  const hasGuestName = Boolean(personalization.guestName.trim());

  const topClipId = `clip-top-${uid}`;
  const bottomClipId = `clip-bottom-${uid}`;
  const leftClipId = `clip-left-${uid}`;
  const rightClipId = `clip-right-${uid}`;

  return (
    <div className="flex flex-col items-center justify-center w-full px-3 py-4 sm:px-4 sm:py-6">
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

      {/* Main 9:16 Luxury Invitation Stage */}
      <div
        className="relative w-full max-w-[420px] h-[min(92dvh,760px)] min-h-[650px] rounded-2xl overflow-hidden transition-shadow duration-500"
        style={{
          backgroundColor: theme.cardBaseColor,
          boxShadow: theme.cardFrameShadow,
          border: `1px solid ${theme.cardInnerBorder}`,
        }}
      >
        {/* LAYER 0: Inner Card Archival Cotton Paper Background */}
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <DefenseCard
                theme={theme}
                personalization={personalization}
                onReplay={handleReplay}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* LAYER 3: 4-Flap Scalloped Embossed Forest Envelope + Pearl-Ivory Wax Seal */}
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

          {/* Top Flap + Attached Pearl-Ivory Wax Seal */}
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

            {/* Photorealistic Pearl-Ivory Wax Seal mounted at the tip of the Top Flap */}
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
                  className="relative z-10 w-[108px] h-[108px] sm:w-[122px] sm:h-[122px] object-contain select-none"
                  style={{
                    filter: "drop-shadow(0 12px 20px rgba(0, 0, 0, 0.55))",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Optional Personal Addressee + Tap Cue near bottom of closed envelope */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="tap-cue"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.45 }}
                className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 px-6 text-center"
              >
                {hasGuestName && (
                  <div
                    className="rounded-xl px-4 py-2 backdrop-blur-md"
                    style={{
                      backgroundColor: "rgba(14, 32, 25, 0.62)",
                      border: `1px solid ${theme.envelopeBorderHighlight}`,
                    }}
                  >
                    <p
                      className={`text-[10px] tracking-[0.2em] uppercase opacity-80 ${theme.sansFontClass}`}
                      style={{ color: theme.cueTextColor }}
                    >
                      {personalization.salutation}
                    </p>
                    <p
                      className={`mt-0.5 text-lg italic font-medium leading-snug ${theme.displayFontClass}`}
                      style={{ color: theme.cueTextColor }}
                    >
                      {personalization.guestName}
                    </p>
                  </div>
                )}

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

          {/* Full-surface accessible trigger button over the closed envelope */}
          {isClosed && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              aria-label="Chạm dấu sáp để mở thiệp mời lễ bảo vệ luận văn thạc sĩ"
              className="absolute inset-0 z-40 cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60"
            />
          )}
        </div>
      </div>
    </div>
  );
}
