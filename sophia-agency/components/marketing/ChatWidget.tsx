"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";
import { matchQuery, type Persona } from "@/lib/personas";

type Message = {
  id: string;
  role: "sophia" | "user";
  text: string;
  /** While true, the message types out one character at a time. */
  streaming?: boolean;
};

const STREAM_INTERVAL_MS = 12; // ~80 chars/sec — feels natural, not too fast
const TYPING_PAUSE_MS = 480; // delay before Sophia starts streaming

function newId() {
  return Math.random().toString(36).slice(2, 9);
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                              */
/* -------------------------------------------------------------------------- */

function SophiaAvatar({ accent }: { accent: string }) {
  return (
    <div
      className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
      style={{
        background: `radial-gradient(circle at 30% 30%, ${accent}, var(--color-gold) 80%)`,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.08), 0 0 16px -2px ${accent}55`,
      }}
      aria-hidden
    >
      <Sparkles size={11} className="text-obsidian/80" />
    </div>
  );
}

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1 px-1 py-0.5"
      role="status"
      aria-label="Sophia is typing"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block h-1.5 w-1.5 rounded-full bg-ink-secondary"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </div>
  );
}

function MessageBubble({
  message,
  accent,
}: {
  message: Message;
  accent: string;
}) {
  const isSophia = message.role === "sophia";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: ease.outExpo }}
      className={cn(
        "flex gap-3 px-4 py-2.5",
        isSophia ? "items-start" : "flex-row-reverse items-start",
      )}
    >
      {isSophia && <SophiaAvatar accent={accent} />}
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
          isSophia
            ? "bg-elevated/80 text-ink-primary border border-hairline"
            : "text-obsidian font-medium",
        )}
        style={
          !isSophia
            ? {
                background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                boxShadow: `0 0 0 1px ${accent}55, 0 4px 16px -4px ${accent}55`,
              }
            : undefined
        }
      >
        {message.text}
        {message.streaming && (
          <span
            className="ml-0.5 inline-block h-3 w-[2px] -mb-0.5 bg-ink-secondary align-middle"
            style={{ animation: "blink 1s step-end infinite" }}
            aria-hidden
          />
        )}
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main widget                                                                 */
/* -------------------------------------------------------------------------- */

export function ChatWidget({ persona }: { persona: Persona }) {
  const reduced = useReducedMotion();
  // Parent remounts via `key={persona.id}`, so initial state is sufficient.
  const [messages, setMessages] = useState<Message[]>(() => [
    { id: newId(), role: "sophia", text: persona.greeting },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const streamingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const thinkingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Auto-scroll on new content */
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [messages, thinking, reduced]);

  /* Cleanup timers on unmount */
  useEffect(() => {
    return () => {
      if (streamingTimerRef.current) clearInterval(streamingTimerRef.current);
      if (thinkingTimerRef.current) clearTimeout(thinkingTimerRef.current);
    };
  }, []);

  const streamReply = useCallback(
    (fullText: string) => {
      const id = newId();
      // Seed an empty streaming bubble
      setMessages((prev) => [
        ...prev,
        { id, role: "sophia", text: "", streaming: true },
      ]);

      if (reduced) {
        // No streaming — render in full, then drop the streaming flag
        setMessages((prev) =>
          prev.map((m) =>
            m.id === id ? { ...m, text: fullText, streaming: false } : m,
          ),
        );
        return;
      }

      let i = 0;
      streamingTimerRef.current = setInterval(() => {
        i += 1;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === id ? { ...m, text: fullText.slice(0, i) } : m,
          ),
        );
        if (i >= fullText.length) {
          if (streamingTimerRef.current) {
            clearInterval(streamingTimerRef.current);
            streamingTimerRef.current = null;
          }
          setMessages((prev) =>
            prev.map((m) => (m.id === id ? { ...m, streaming: false } : m)),
          );
        }
      }, STREAM_INTERVAL_MS);
    },
    [reduced],
  );

  const ask = useCallback(
    (question: string) => {
      const trimmed = question.trim();
      if (!trimmed) return;

      // Cancel any in-flight stream so we don't overlap
      if (streamingTimerRef.current) {
        clearInterval(streamingTimerRef.current);
        streamingTimerRef.current = null;
      }
      if (thinkingTimerRef.current) {
        clearTimeout(thinkingTimerRef.current);
        thinkingTimerRef.current = null;
      }
      // Finalize any partially-streamed message
      setMessages((prev) =>
        prev.map((m) => (m.streaming ? { ...m, streaming: false } : m)),
      );

      // Append user message
      setMessages((prev) => [
        ...prev,
        { id: newId(), role: "user", text: trimmed },
      ]);
      setInput("");
      setThinking(true);

      const matched = matchQuery(trimmed, persona);
      const reply = matched ? matched.reply : persona.fallback;

      thinkingTimerRef.current = setTimeout(() => {
        setThinking(false);
        streamReply(reply);
      }, TYPING_PAUSE_MS);
    },
    [persona, streamReply],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  /* Suggested questions are only shown when conversation is at greeting */
  const showSuggestions = messages.length === 1 && messages[0]?.role === "sophia";

  const suggestions = useMemo(
    () => persona.qa.slice(0, 4).map((q) => q.prompt),
    [persona],
  );

  return (
    <div className="flex h-[500px] flex-col overflow-hidden rounded-xl border border-hairline bg-obsidian/95 backdrop-blur-md shadow-glass">
      {/* Header */}
      <header
        className="flex items-center gap-3 border-b border-hairline px-4 py-3"
        style={{
          background: `linear-gradient(180deg, ${persona.accent}10, transparent)`,
        }}
      >
        <SophiaAvatar accent={persona.accent} />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-ink-primary leading-tight truncate">
            Sophia · {persona.brand}
          </p>
          <p className="text-2xs text-ink-tertiary leading-tight truncate">
            {persona.role}
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-2xs text-ink-tertiary">
          <span
            className="block h-1.5 w-1.5 rounded-full bg-emerald-400"
            style={{ boxShadow: "0 0 8px rgba(74, 222, 128, 0.6)" }}
            aria-hidden
          />
          <span>Online</span>
        </div>
      </header>

      {/* Messages */}
      <div
        ref={scrollerRef}
        className="flex-1 overflow-y-auto py-2 scroll-smooth"
        role="log"
        aria-live="polite"
        aria-atomic="false"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} accent={persona.accent} />
          ))}
          {thinking && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: ease.outExpo }}
              className="flex items-start gap-3 px-4 py-2.5"
            >
              <SophiaAvatar accent={persona.accent} />
              <div className="rounded-2xl border border-hairline bg-elevated/80 px-3 py-2">
                <TypingDots />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Suggested questions */}
        {showSuggestions && !thinking && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ease.outExpo, delay: 0.3 }}
            className="px-4 pb-2 pt-3"
          >
            <p className="mb-2 text-2xs font-mono uppercase tracking-[0.16em] text-ink-tertiary">
              Try asking
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full border border-hairline bg-elevated/60 px-3 py-1.5 text-xs text-ink-secondary transition-[color,border-color,background] duration-150 hover:border-hairline-strong hover:text-ink-primary hover:bg-elevated"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-hairline bg-elevated/40 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask ${persona.brand} anything...`}
          aria-label={`Message Sophia at ${persona.brand}`}
          className="flex-1 bg-transparent px-2 py-2 text-sm text-ink-primary placeholder:text-ink-tertiary focus:outline-none"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={!input.trim() || thinking}
          aria-label="Send message"
          className={cn(
            "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-200",
            input.trim() && !thinking
              ? "bg-gold text-obsidian hover:bg-gold-glow"
              : "bg-elevated text-ink-tertiary",
          )}
        >
          <ArrowUp size={14} strokeWidth={2.5} />
        </button>
      </form>
    </div>
  );
}
