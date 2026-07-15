import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { useT } from "@/lib/i18n";

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME: Msg = {
  role: "assistant",
  content:
    "नमस्ते! मैं Sarkar2.0 का AI असिस्टेंट हूँ। मैं आपकी worker registration, worker खोजने, या किसी भी सवाल में मदद कर सकता हूँ।\n\nHi! I'm Sarkar2.0's AI assistant — ask me anything in Hindi or English.",
};

export function FloatingChat() {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  async function send(e?: React.FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok) {
        const errText = await res.text();
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content:
              errText ||
              "Sorry, something went wrong. For urgent help, WhatsApp us at 8003991990.",
          },
        ]);
      } else {
        const data = (await res.json()) as { reply: string };
        setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
      }
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Network error. Please try again or WhatsApp us at 8003991990.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label={t("Open chat assistant")}
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#E53935] text-white shadow-2xl shadow-black/50 transition-transform hover:scale-105"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {open && (
        <div className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-black/95 text-white shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <div className="font-display text-lg italic leading-none">Sarkar Assistant</div>
              <div className="mt-1 text-[11px] text-white/50">Hindi / English · WhatsApp: 8003991990</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label={t("Close chat")}
              className="rounded-full p-1.5 text-white/60 hover:bg-white/5 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto max-w-[85%] bg-[#E53935] text-white"
                    : "mr-auto max-w-[90%] bg-white/5 text-white/90"
                }`}
              >
                {m.content}
              </div>
            ))}
            {busy && (
              <div className="mr-auto flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 text-xs text-white/60">
                <Loader2 className="h-3 w-3 animate-spin" /> {t("Thinking…")}
              </div>
            )}
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-white/10 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("Ask in Hindi or English…")}
              className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:bg-white/10"
              disabled={busy}
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E53935] text-white disabled:opacity-50"
              aria-label={t("Send")}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
