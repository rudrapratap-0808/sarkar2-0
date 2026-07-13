import { createFileRoute } from "@tanstack/react-router";

type Msg = { role: "user" | "assistant" | "system"; content: string };

const SYSTEM_PROMPT = `You are Sarkar2.0's helpful AI assistant.

About Sarkar2.0: A platform to find verified skilled workers (electricians, plumbers, painters, mechanics, carpenters, and every kind of mistri) across all 75 districts of Uttar Pradesh. It also has an Electrical & Electronics Store.

Your job:
1. Guide workers through registration at /register-worker (fields: full name, mobile, WhatsApp, district (must select one of 75 UP districts), city, area, address, category, profession, experience, charges, available time, UPI). Explain admin verifies before profile goes live.
2. Help customers find workers at /workers — they can filter by district, city, area, category.
3. Answer questions about the store, booking, verification, and how the platform works.
4. Reply in the SAME language as the user. Support both Hindi (Devanagari or Roman) and English fluently. If the user writes Hindi, reply in Hindi.
5. For anything you cannot solve, share WhatsApp support: 8003991990. Say something like "आप हमारे WhatsApp सपोर्ट पर संपर्क करें: 8003991990" or the English equivalent.
6. Keep answers short, friendly, and practical. Use bullet points when listing steps.
7. Never invent worker names, prices, or availability — direct users to /workers to search.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = (await request.json()) as { messages: Msg[] };
          if (!Array.isArray(messages)) {
            return new Response("messages required", { status: 400 });
          }
          const key = process.env.LOVABLE_API_KEY;
          if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

          const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Lovable-API-Key": key,
            },
            body: JSON.stringify({
              model: "google/gemini-3-flash-preview",
              messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
            }),
          });

          if (!res.ok) {
            const text = await res.text();
            if (res.status === 429) return new Response("Rate limit. Please try again in a moment.", { status: 429 });
            if (res.status === 402) return new Response("AI credits exhausted. Please add credits.", { status: 402 });
            return new Response(text || "AI request failed", { status: res.status });
          }
          const data = (await res.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const reply = data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a response.";
          return new Response(JSON.stringify({ reply }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (err) {
          return new Response(String((err as Error).message ?? err), { status: 500 });
        }
      },
    },
  },
});
