import { createFileRoute } from "@tanstack/react-router";
import { StoreView } from "@/components/store-view";
import { ELECTRONICS_STORE } from "@/lib/stores";

export const Route = createFileRoute("/store/electronics")({
  head: () => ({
    meta: [
      { title: "Electronics Store — Sarkar2.0" },
      { name: "description", content: "Mobiles, laptops, TVs, CCTV, storage, appliances and accessories. Sarkar2.0 Electronics Store." },
      { property: "og:title", content: "Electronics Store — Sarkar2.0" },
      { property: "og:description", content: "Mobiles, laptops, TVs, CCTV, appliances and components." },
    ],
  }),
  component: () => <StoreView store={ELECTRONICS_STORE} />,
});
