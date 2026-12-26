import { useMemo } from "react";
import {
  ACTIVE_THEME,
  getPersonalizationFromUrl,
  isCreatorMode,
} from "./data/invitation";
import { EnvelopeScene } from "./components/EnvelopeScene";
import { CreatorStudio } from "./components/CreatorStudio";

export default function App() {
  const creatorMode = useMemo(() => isCreatorMode(), []);
  const personalization = useMemo(() => getPersonalizationFromUrl(), []);

  if (creatorMode) {
    return <CreatorStudio />;
  }

  return (
    <main
      className="min-h-[100dvh] w-full flex flex-col items-center justify-center"
      style={{ backgroundColor: ACTIVE_THEME.pageBg }}
    >
      <EnvelopeScene
        theme={ACTIVE_THEME}
        personalization={personalization}
      />
    </main>
  );
}
