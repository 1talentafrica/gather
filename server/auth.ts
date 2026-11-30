import type { Organizer } from "@shared/types"
import type { Context, MiddlewareHandler } from "hono"
import { deleteCookie, getCookie, setCookie } from "hono/cookie"

import { first, hashToken, run, type AppEnv } from "./d1"

const COOKIE_NAME = "gather_session"
const SESSION_TTL_MS = 12 * 60 * 60 * 1000

function randomToken(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("")
}

function cookieIsSecure(c: Context<AppEnv>): boolean {
  return new URL(c.req.url).protocol === "https:"
}

export async function currentOrganizer(
  c: Context<AppEnv>,
): Promise<Organizer | null> {
  const token = getCookie(c, COOKIE_NAME)
  if (!token) return null

  const row = await first<Organizer>(
    c.env.DB,
    `SELECT o.id, o.name, o.email, o.role
       FROM sessions s
       JOIN organizers o ON o.id = s.organizer_id
      WHERE s.token_hash = ? AND s.expires_at > ?`,
    await hashToken(token),
    Date.now(),
  )
  return row ?? null
}

export async function startSession(
  c: Context<AppEnv>,
  organizerId: number,
): Promise<void> {
  const token = randomToken()

  // Expired rows are cheap to remove and cannot be read again.
  await run(c.env.DB, "DELETE FROM sessions WHERE expires_at <= ?", Date.now())
  await run(
    c.env.DB,
    "INSERT INTO sessions (token_hash, organizer_id, expires_at) VALUES (?, ?, ?)",
    await hashToken(token),
    organizerId,
    Date.now() + SESSION_TTL_MS,
  )

  setCookie(c, COOKIE_NAME, token, {
    httpOnly: true,
    path: "/",
    sameSite: "Lax",
    maxAge: SESSION_TTL_MS / 1000,
    secure: cookieIsSecure(c),
  })
}

export async function endSession(c: Context<AppEnv>): Promise<void> {
  const token = getCookie(c, COOKIE_NAME)
  if (token) {
    await run(
      c.env.DB,
      "DELETE FROM sessions WHERE token_hash = ?",
      await hashToken(token),
    )
  }
  deleteCookie(c, COOKIE_NAME, {
    path: "/",
    secure: cookieIsSecure(c),
  })
}

export async function endAllSessionsFor(
  c: Context<AppEnv>,
  organizerId: number,
): Promise<void> {
  await run(c.env.DB, "DELETE FROM sessions WHERE organizer_id = ?", organizerId)
}

/** Any signed-in account, attendee or organizer. */
export const requireAccount: MiddlewareHandler<AppEnv> = async (c, next) => {
  const organizer = await currentOrganizer(c)
  if (!organizer) {
    return c.json({ message: "Sign in to continue." }, 401)
  }

  c.set("organizer", organizer)
  await next()
}

export const requireOrganizer: MiddlewareHandler<AppEnv> = async (
  c,
  next,
) => {
  const organizer = await currentOrganizer(c)
  if (!organizer) {
    return c.json({ message: "Organizer sign-in required." }, 401)
  }
  if (organizer.role !== "organizer") {
    return c.json({ message: "This area is for event organizers." }, 403)
  }

  c.set("organizer", organizer)
  await next()
}
