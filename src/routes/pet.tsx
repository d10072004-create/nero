import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { NeroActor } from "@/components/nero/figure";
import { neroDesktop } from "@/lib/nero/desktop";
import { readStage, type NeroMood } from "@/lib/nero/stage";
import { useNeroStore } from "@/lib/nero/store";
import type { NeroState } from "@/lib/nero/types";

export const Route = createFileRoute("/pet")({
  component: PetWindow,
});

function PetWindow() {
  const settings = useNeroStore();
  const [live, setLive] = useState<{ state: NeroState; mood: NeroMood }>({ state: "idle", mood: "talk" });
  useEffect(() => {
    document.documentElement.classList.add("nero-pet");
    void useNeroStore.persist.rehydrate();
    const pull = () => setLive(readStage());
    pull();
    window.addEventListener("storage", pull);
    const id = window.setInterval(pull, 250);
    return () => {
      document.documentElement.classList.remove("nero-pet");
      window.removeEventListener("storage", pull);
      window.clearInterval(id);
    };
  }, []);
  return (
    <main className="nero-drag flex h-dvh items-end justify-center">
      <NeroActor
        look={settings.look}
        state={live.state}
        mood={live.mood}
        roam={settings.roam && live.state === "idle"}
        motion={settings.motion}
        scale={settings.scale}
        label="Nero"
        onDoubleClick={() => void neroDesktop()?.closePet()}
      />
    </main>
  );
}
