import { createFileRoute } from "@tanstack/react-router";
import { StoreView } from "@/components/store-view";
import { ELECTRICAL_STORE } from "@/lib/stores";

export const Route = createFileRoute("/store/electrical")({
  head: () => ({
    meta: [
      { title: "Electrical Store — Sarkar2.0" },
      { name: "description", content: "Wires, switches, MCBs, fans, lights, inverters, batteries, solar and tools. Sarkar2.0 Electrical Store." },
      { property: "og:title", content: "Electrical Store — Sarkar2.0" },
      { property: "og:description", content: "Every electrical essential — wires, switches, MCBs, fans, lights, inverters, solar." },
    ],
  }),
  component: () => <StoreView store={ELECTRICAL_STORE} />,
});
