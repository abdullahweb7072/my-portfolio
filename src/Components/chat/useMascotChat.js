"use client";

import { useCallback, useRef, useState } from "react";

const WELCOME = {
  id: "welcome",
  role: "assistant",
  content: "Beep boop! I'm Abdullah's robot assistant. Ask me about his projects, skills or how to hire him.",
};

const ERRORS = {
  rate_limited: "Whoa, too many questions at once! Give me a minute to cool my circuits.",
  provider_busy: "I'm a bit overloaded right now. Try again in a moment, or use the contact page.",
  default: "My brain is offline at the moment. Please reach Abdullah through the contact page.",
};

let counter = 0;
const nextId = () => `m${Date.now()}-${counter++}`;

export default function useMascotChat({ onStateChange } = {}) {
  const [messages, setMessages] = useState([WELCOME]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesRef = useRef([WELCOME]);
  const abortRef = useRef(null);
  const loadingRef = useRef(false);

  const commit = useCallback((next) => {
    messagesRef.current = next;
    setMessages(next);
  }, []);

  const patchLast = useCallback(
    (content) => {
      const list = messagesRef.current;
      const last = list[list.length - 1];
      commit([...list.slice(0, -1), { ...last, content }]);
    },
    [commit]
  );

  const send = useCallback(
    async (text) => {
      const clean = (text || "").trim().slice(0, 500);
      if (!clean || loadingRef.current) return;

      loadingRef.current = true;
      setIsLoading(true);
      onStateChange?.("thinking");

      const userMsg = { id: nextId(), role: "user", content: clean };
      const botMsg = { id: nextId(), role: "assistant", content: "" };
      const history = [...messagesRef.current, userMsg]
        .filter((m) => m.id !== "welcome" && m.content)
        .map(({ role, content }) => ({ role, content }));

      commit([...messagesRef.current, userMsg, botMsg]);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: controller.signal,
        });

        if (!res.ok || !res.body) {
          let code = "default";
          try {
            code = (await res.json()).error || "default";
          } catch {}
          patchLast(ERRORS[code] || ERRORS.default);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let full = "";
        onStateChange?.("talking");

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          full += decoder.decode(value, { stream: true });
          patchLast(full);
        }

        if (!full.trim()) patchLast(ERRORS.default);
      } catch (err) {
        if (err.name === "AbortError") {
          const last = messagesRef.current[messagesRef.current.length - 1];
          if (!last.content) patchLast("(stopped)");
        } else {
          patchLast(ERRORS.default);
        }
      } finally {
        abortRef.current = null;
        loadingRef.current = false;
        setIsLoading(false);
        onStateChange?.("idle");
      }
    },
    [commit, patchLast, onStateChange]
  );

  const stop = useCallback(() => abortRef.current?.abort(), []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    commit([WELCOME]);
  }, [commit]);

  return { messages, isLoading, send, stop, reset };
}