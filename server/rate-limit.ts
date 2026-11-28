import { first, run, type D1Database } from "./d1"

export interface RateLimitResult {
  allowed: boolean
  retryAfterSeconds: number
}

/**
 * Fixed-window counter shared through D1, so the limit survives isolate
 * restarts. One row per key; the window resets in place.
 */
export async function consumeRateLimit(
  db: D1Database,
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const now = Date.now()
  const cutoff = now - windowMs

  const row = await first<{ count: number; window_start: number }>(
    db,
    `INSERT INTO rate_limits (key, window_start, count) VALUES (?, ?, 1)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN rate_limits.window_start <= ? THEN 1 ELSE rate_limits.count + 1 END,
       window_start = CASE WHEN rate_limits.window_start <= ? THEN ? ELSE rate_limits.window_start END
     RETURNING count, window_start`,
    key,
    now,
    cutoff,
    cutoff,
    now,
  )

  if (!row) return { allowed: true, retryAfterSeconds: 0 }

  return {
    allowed: row.count <= limit,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((row.window_start + windowMs - now) / 1000),
    ),
  }
}

export async function clearOldRateLimits(db: D1Database): Promise<void> {
  await run(
    db,
    "DELETE FROM rate_limits WHERE window_start < ?",
    Date.now() - 24 * 60 * 60 * 1000,
  )
}
