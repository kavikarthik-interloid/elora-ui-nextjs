"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Home from "@/components/home/home";
import { EloraIntro } from "@/components/animation/elora-intro";

const KEY = "elora-intro-seen";

const subscribe = () => () => {};
const getSnapshot = () => sessionStorage.getItem(KEY) === "true";
const getServerSnapshot = () => true;

export default function HomePage() {
  const hasSeenIntro = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem(KEY, "true");
    setIntroDone(true);
  }, []);
  const showIntro = !hasSeenIntro && !introDone;

  return (
    <main className="h-full">
      {showIntro && <EloraIntro onComplete={handleIntroComplete} />}
      <Home />
    </main>
  );
}
