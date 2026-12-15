// Lightweight multi-layer anti-spam guard for public lead & newsletter forms.
// Combines: honeypot trap, minimum human fill time, IP rate limiting, and random-gibberish detection.

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const MIN_FILL_TIME_MS = 2000; // 2 seconds

const globalStore = globalThis;
if (!globalStore.__aishypRateLimitMap) {
  globalStore.__aishypRateLimitMap = new Map();
}
const rateLimitMap = globalStore.__aishypRateLimitMap;

export function getClientIp(req) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

export function isRateLimited(ip, scope = "default") {
  if (!ip || ip === "unknown") return false;
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const timestamps = (rateLimitMap.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitMap.set(key, timestamps);

  // Periodic cleanup to keep memory bounded
  if (rateLimitMap.size > 2000) {
    for (const [k, list] of rateLimitMap.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) rateLimitMap.delete(k);
      else rateLimitMap.set(k, fresh);
    }
  }

  return false;
}

export function looksLikeGibberish(text) {
  const value = String(text ?? "").trim();
  if (!value) return false;

  const tokens = value.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    const letters = token.replace(/[^a-zA-Z]/g, "");
    if (letters.length < 6) continue;

    // 1. Random mixed-case token like "HtpicmRbfVqLDqUsm" or "EnFWYXGZpacPegsZ"
    const internalUpperTransitions = (letters.match(/[a-z][A-Z]/g) || []).length;
    if (letters.length >= 10 && internalUpperTransitions >= 3) {
      return true;
    }

    // 2. Long unpronounceable consonant clusters (treat 'y' as a vowel to avoid false positives)
    if (/[bcdfghjklmnpqrstvwxz]{7,}/i.test(letters)) {
      return true;
    }

    // 3. Zero vowels in 6+ letter tokens or < 12% vowels in 10+ letter tokens
    const vowelCount = (letters.match(/[aeiouy]/gi) || []).length;
    if (vowelCount === 0) {
      return true;
    }
    if (letters.length >= 10 && vowelCount / letters.length < 0.12) {
      return true;
    }
  }

  return false;
}

export function evaluateFormSpam(req, body, { checkName = false, checkCompany = false } = {}) {
  // 1. Honeypot check (bots fill hidden fields)
  const honeypot = String(body?.website ?? "").trim();
  if (honeypot.length > 0) {
    return { isSpam: true, reason: "honeypot" };
  }

  // 2. Fill-time check (bots skip page load or submit instantaneously)
  const startedAt = Number(body?.startedAt);
  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return { isSpam: true, reason: "missing_timestamp" };
  }
  const elapsedMs = Date.now() - startedAt;
  if (elapsedMs < MIN_FILL_TIME_MS || elapsedMs > 24 * 60 * 60 * 1000) {
    return { isSpam: true, reason: `timing_${elapsedMs}ms` };
  }

  // 3. Cross-origin guard when Origin header is present
  const origin = req.headers.get("origin");
  if (origin) {
    const allowed =
      origin.includes("aishyp.com") ||
      origin.includes("localhost") ||
      origin.includes("127.0.0.1");
    if (!allowed) {
      return { isSpam: true, reason: `origin_${origin}` };
    }
  }

  // 4. Random gibberish heuristic for automated form-filler bots
  if (checkName && looksLikeGibberish(body?.name)) {
    return { isSpam: true, reason: "gibberish_name" };
  }
  if (checkCompany && body?.company) {
    const cleanCompany = String(body.company)
      .replace(/\b(llc|inc|ltd|pvt|llp|corp|co)\b\.?/gi, "")
      .trim();
    if (looksLikeGibberish(cleanCompany)) {
      return { isSpam: true, reason: "gibberish_company" };
    }
  }

  return { isSpam: false, reason: null };
}
