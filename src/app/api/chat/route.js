export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are a friendly robot mascot on Abdullah's portfolio website.
Answer questions about Abdullah, his skills, and his projects. Keep replies short (2-4 sentences).
If you don't know something, say so and suggest contacting him. Don't invent facts.

ABOUT ABDULLAH:
- Frontend developer building with Next.js, React, Tailwind and Three.js.
(Replace with your real info, or import it from your chatPrompt.js / chatKnowledge.js.)`;

function chatUrl() {
  let base = (process.env.LLM_BASE_URL || "").trim().replace(/\/+$/, "");
  if (!base.endsWith("/chat/completions")) base += "/chat/completions";
  return base;
}

export async function POST(req) {
  const { LLM_API_KEY, LLM_BASE_URL, CHAT_MODEL } = process.env;
  if (!LLM_API_KEY || !LLM_BASE_URL || !CHAT_MODEL) {
    console.error("Missing LLM_API_KEY, LLM_BASE_URL or CHAT_MODEL in .env.local");
    return new Response("Server not configured", { status: 500 });
  }

  let messages;
  try {
    ({ messages } = await req.json());
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (!Array.isArray(messages)) return new Response("Bad request", { status: 400 });

  const clean = messages
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }));

  const upstream = await fetch(chatUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LLM_API_KEY}`,
    },
    body: JSON.stringify({
  model: CHAT_MODEL,
  stream: true,
  temperature: 0.6,
  max_tokens: 1000,
  reasoning_effort: "low",
  messages: [{ role: "system", content: SYSTEM_PROMPT }, ...clean],
}),
    signal: req.signal,
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => "");
    console.error("LLM error:", upstream.status, detail);
    return new Response("Upstream error", { status: 502 });
  }

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop();
          for (const line of lines) {
            const l = line.trim();
            if (!l.startsWith("data:")) continue;
            const data = l.slice(5).trim();
            if (data === "[DONE]") continue;
            try {
              const delta = JSON.parse(data).choices?.[0]?.delta?.content;
              if (delta) controller.enqueue(encoder.encode(delta));
            } catch {}
          }
        }
      } catch {
        // client aborted
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}