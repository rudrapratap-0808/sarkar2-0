import { createFileRoute } from "@tanstack/react-router";
import { StoreComingSoon } from "@/components/store-coming-soon";

export const Route = createFileRoute("/store/electronics")({
  head: () => ({
    meta: [
      { title: "Electrical & Electronics Store — Coming Soon | Sarkar2.0" },
      { name: "description", content: "Sarkar2.0 Electrical & Electronics Store is launching soon. Sign up to get notified about our grand launch." },
      { property: "og:title", content: "Electrical & Electronics Store — Coming Soon | Sarkar2.0" },
      { property: "og:description", content: "Sarkar2.0 Electrical & Electronics Store is launching soon. Sign up to get notified about our grand launch." },
    ],
  }),
  component: () => <StoreComingSoon />,
});
