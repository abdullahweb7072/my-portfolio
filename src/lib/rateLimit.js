// In-memory sliding window. Fine for one server instance; on serverless
// hosts each instance has its own memory, so treat it as a soft limit.
const hits = new Map();

export function rateLimit(key, limit = 12, windowMs = 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false, retryAfter: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  // Occasional cleanup so the map doesn't grow forever.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (!v.some((t) => now - t < windowMs)) hits.delete(k);
    }
  }
  return { ok: true, retryAfter: 0 };
}