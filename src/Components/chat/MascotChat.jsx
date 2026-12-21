"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAccent } from "../AccentProvider";
import useMascotChat from "./useMascotChat";

const SUGGESTIONS = [
  "What does Abdullah build?",
  "Show me his projects",
  "Is he available for work?",
];

export default function MascotChat() {
  const { theme } = useAccent();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Tell the mascot what the chat is doing (thinking / talking / idle).
  const onStateChange = useCallback((state) => {
    window.dispatchEvent(new CustomEvent("mascot:chat-state", { detail: state }));
  }, []);

  const { messages, isLoading, send, stop, reset } = useMascotChat({ onStateChange });

  // The mascot (or anything else) can open the chat with this event.
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener("mascot:open-chat", openChat);
    return () => window.removeEventListener("mascot:open-chat", openChat);
  }, []);

  // While the panel is open the mascot keeps its own speech bubbles quiet.
  useEffect(() => {
    window.__mascotChatOpen = open;
    return () => {
      window.__mascotChatOpen = false;
    };
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Keep the newest message in view while a reply streams in.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => inputRef.current?.focus(), 150);
    return () => clearTimeout(id);
  }, [open]);

  const submit = (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;
    send(input);
    setInput("");
  };

  const showSuggestions = messages.length === 1;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
      style={{ "--chat-accent": theme.color }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with the robot"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="flex h-[min(32rem,calc(100vh-7rem))] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 animate-pulse rounded-full"
                  style={{ background: "var(--chat-accent)" }}
                />
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  Ask the robot
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-white/60">
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-md px-2 py-1 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-md px-2 py-1 text-base leading-none transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              role="log"
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => {
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                        isUser
                          ? "rounded-br-md text-white"
                          : "rounded-bl-md bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-white/90"
                      }`}
                      style={isUser ? { background: "var(--chat-accent)" } : undefined}
                    >
                      {m.content || (
                        <span className="inline-flex gap-1 py-1" aria-label="Thinking">
                          {[0, 1, 2].map((i) => (
                            <span
                              key={i}
                              className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 dark:bg-white/60"
                              style={{ animationDelay: `${i * 120}ms` }}
                            />
                          ))}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {showSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-slate-300 px-3 py-1.5 text-xs text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 dark:border-white/15 dark:text-white/80 dark:hover:border-white/40 dark:hover:bg-white/10"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={submit}
              className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-white/10"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Type a question..."
                aria-label="Your question"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/30"
              />
              {isLoading ? (
                <button
                  type="button"
                  onClick={stop}
                  className="rounded-xl bg-slate-200 px-3 py-2 text-sm text-slate-800 transition hover:bg-slate-300 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                >
                  Stop
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-white transition disabled:opacity-40"
                  style={{ background: "var(--chat-accent)" }}
                >
                  Send
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white shadow-xl"
        style={{ background: "var(--chat-accent)" }}
      >
        {open ? "×" : "💬"}
      </motion.button>
    </div>
  );
}