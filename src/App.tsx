import { useEffect, useState } from "react";
import {
  THEMES,
  getInitialThemeId,
  type ThemeId,
} from "./data/invitation";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { EnvelopeScene } from "./components/EnvelopeScene";

export default function App() {
  const [themeId, setThemeId] = useState<ThemeId>(() => getInitialThemeId());

  const activeTheme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("ban", activeTheme.queryValue);
    window.history.replaceState({}, "", url.toString());
  }, [activeTheme.queryValue]);

  return (
    <main
      className="min-h-[100dvh] w-full flex flex-col items-center justify-start sm:justify-center transition-colors duration-700"
      style={{ backgroundColor: activeTheme.pageBg }}
    >
      <ThemeSwitcher
        activeTheme={activeTheme}
        onSelectTheme={(id) => setThemeId(id)}
      />

      {/* Keyed by themeId so switching versions resets cleanly to the closed envelope */}
      <EnvelopeScene key={activeTheme.id} theme={activeTheme} />
    </main>
  );
}
