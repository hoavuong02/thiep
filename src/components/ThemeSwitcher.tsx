import { motion } from "motion/react";
import { THEMES, type ThemeConfig, type ThemeId } from "../data/invitation";

interface ThemeSwitcherProps {
  activeTheme: ThemeConfig;
  onSelectTheme: (id: ThemeId) => void;
}

export function ThemeSwitcher({
  activeTheme,
  onSelectTheme,
}: ThemeSwitcherProps) {
  return (
    <nav
      aria-label="Chọn phiên bản thiệp mời"
      className="w-full max-w-[480px] mx-auto px-3 pt-2.5 pb-2 sm:pt-3 sm:pb-2.5"
    >
      <div
        className="grid grid-cols-3 gap-1 p-1 rounded-full backdrop-blur-md transition-colors duration-500"
        style={{
          backgroundColor: activeTheme.switcherBg,
          border: `1px solid ${activeTheme.switcherBorder}`,
        }}
      >
        {THEMES.map((theme) => {
          const isActive = theme.id === activeTheme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onSelectTheme(theme.id)}
              aria-pressed={isActive}
              className={`relative rounded-full px-1.5 py-1.5 sm:px-2.5 sm:py-2 text-center transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 active:scale-[0.98] ${activeTheme.sansFontClass}`}
              style={{
                color: isActive
                  ? activeTheme.switcherActiveText
                  : activeTheme.switcherText,
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="activeThemePill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: activeTheme.switcherActiveBg }}
                />
              )}
              <span className="relative z-10 block text-[11px] sm:text-xs font-medium tracking-wide whitespace-nowrap">
                {theme.shortLabel}
              </span>
              <span className="relative z-10 block text-[9px] sm:text-[10px] opacity-80 whitespace-nowrap mt-0.5">
                {theme.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
