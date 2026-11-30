import type { Organizer, Role } from "@shared/types"

import { first, isUniqueViolation, run, type D1Database } from "./d1"
import { burnPasswordCheck, hashPassword, verifyPassword } from "./passwords"

interface OrganizerRow extends Organizer {
  password_hash: string
}

export interface SignupInput {
  name: string
  email: string
  password: string
  role: Role
}

export type SignupResult =
  | { ok: true; organizer: Organizer }
  | { ok: false; reason: "email_taken" }

function toOrganizer(row: OrganizerRow): Organizer {
  return { id: row.id, name: row.name, email: row.email, role: row.role }
}

export async function findOrganizerById(
  db: D1Database,
  id: number,
): Promise<Organizer | null> {
  const row = await first<OrganizerRow>(
    db,
    "SELECT id, name, email, role, password_hash FROM organizers WHERE id = ?",
    id,
  )
  return row ? toOrganizer(row) : null
}

export async function createOrganizer(
  db: D1Database,
  input: SignupInput,
): Promise<SignupResult> {
  try {
    const result = await run(
      db,
      "INSERT INTO organizers (name, email, role, password_hash) VALUES (?, ?, ?, ?)",
      input.name,
      input.email,
      input.role,
      await hashPassword(input.password),
    )
    const organizer = await findOrganizerById(
      db,
      Number(result.meta.last_row_id),
    )
    if (!organizer) {
      throw new Error("Organizer was inserted but could not be read back.")
    }
    return { ok: true, organizer }
  } catch (error) {
    if (isUniqueViolation(error)) return { ok: false, reason: "email_taken" }
    throw error
  }
}

/**
 * Returns the organizer only when the email exists and the password matches.
 * Unknown emails still pay for a password check, so timing does not reveal
 * which addresses are registered.
 */
export async function verifyOrganizerCredentials(
  db: D1Database,
  email: string,
  password: string,
  hardened = true,
): Promise<Organizer | null> {
  const row = await first<OrganizerRow>(
    db,
    "SELECT id, name, email, role, password_hash FROM organizers WHERE email = ?",
    email,
  )

  if (!row) {
    if (hardened) await burnPasswordCheck(password)
    return null
  }

  if (!(await verifyPassword(password, row.password_hash))) return null
  return toOrganizer(row)
}

export async function findOrganizerByEmail(
  db: D1Database,
  email: string,
): Promise<Organizer | null> {
  const row = await first<OrganizerRow>(
    db,
    "SELECT id, name, email, role, password_hash FROM organizers WHERE email = ?",
    email,
  )
  return row ? toOrganizer(row) : null
}

export type ProfileResult =
  | { ok: true; organizer: Organizer }
  | { ok: false; reason: "not_found" | "email_taken" }

export async function updateProfile(
  db: D1Database,
  id: number,
  input: { name: string; email: string },
): Promise<ProfileResult> {
  try {
    const result = await run(
      db,
      "UPDATE organizers SET name = ?, email = ? WHERE id = ?",
      input.name,
      input.email,
      id,
    )
    if (result.meta.changes === 0) return { ok: false, reason: "not_found" }
  } catch (error) {
    if (isUniqueViolation(error)) return { ok: false, reason: "email_taken" }
    throw error
  }

  const organizer = await findOrganizerById(db, id)
  return organizer ? { ok: true, organizer } : { ok: false, reason: "not_found" }
}

export async function setPassword(
  db: D1Database,
  id: number,
  password: string,
): Promise<void> {
  await run(
    db,
    "UPDATE organizers SET password_hash = ? WHERE id = ?",
    await hashPassword(password),
    id,
  )
}
