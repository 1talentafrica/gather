import { first, hashToken, run, type D1Database } from "./d1"

const RESET_TTL_MS = 15 * 60 * 1000

export interface ResetPolicy {
  /** Number of digits in the emailed code. */
  digits: number
  /** Wrong guesses allowed before the code is burned. null = unlimited. */
  maxAttempts: number | null
}

export const LAB_RESET_POLICY: ResetPolicy = { digits: 4, maxAttempts: null }
export const HARDENED_RESET_POLICY: ResetPolicy = { digits: 8, maxAttempts: 5 }

function randomCode(digits: number): string {
  const [value] = crypto.getRandomValues(new Uint32Array(1))
  return String(value % 10 ** digits).padStart(digits, "0")
}

/** Issues a fresh code and retires any earlier ones for the same account. */
export async function createResetCode(
  db: D1Database,
  organizerId: number,
  policy: ResetPolicy,
): Promise<string> {
  const code = randomCode(policy.digits)
  const now = Date.now()

  await run(
    db,
    "UPDATE password_resets SET used_at = ? WHERE organizer_id = ? AND used_at IS NULL",
    now,
    organizerId,
  )
  await run(
    db,
    "INSERT INTO password_resets (organizer_id, code_hash, expires_at) VALUES (?, ?, ?)",
    organizerId,
    await hashToken(code),
    now + RESET_TTL_MS,
  )
  return code
}

export type ResetCheck = "ok" | "invalid" | "expired"

/**
 * Checks a code against the newest live reset for the account and, when it
 * matches, marks it used so it cannot be replayed.
 */
export async function consumeResetCode(
  db: D1Database,
  organizerId: number,
  code: string,
  policy: ResetPolicy,
): Promise<ResetCheck> {
  const reset = await first<{
    id: number
    code_hash: string
    attempts: number
    expires_at: number
  }>(
    db,
    `SELECT id, code_hash, attempts, expires_at
       FROM password_resets
      WHERE organizer_id = ? AND used_at IS NULL
      ORDER BY id DESC
      LIMIT 1`,
    organizerId,
  )

  if (!reset) return "invalid"
  if (reset.expires_at <= Date.now()) return "expired"

  if ((await hashToken(code)) !== reset.code_hash) {
    if (policy.maxAttempts !== null) {
      const attempts = reset.attempts + 1
      await run(
        db,
        `UPDATE password_resets
            SET attempts = ?,
                used_at = CASE WHEN ? >= ? THEN ? ELSE used_at END
          WHERE id = ?`,
        attempts,
        attempts,
        policy.maxAttempts,
        Date.now(),
        reset.id,
      )
    }
    return "invalid"
  }

  await run(
    db,
    "UPDATE password_resets SET used_at = ? WHERE id = ?",
    Date.now(),
    reset.id,
  )
  return "ok"
}
