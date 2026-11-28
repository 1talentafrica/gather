import type { Attendee, Event, EventInput } from "@shared/types"

import {
  all,
  first,
  isUniqueViolation,
  run,
  type D1Database,
} from "./d1"

interface EventRow {
  id: number
  organizer_id: number
  title: string
  description: string
  date: string
  location: string
  category: string
  capacity: number
  created_at: string
}

type EventRowWithCount = EventRow & { registered: number }

const selectWithCount = `
  SELECT e.*,
         (SELECT COUNT(*) FROM registrations r WHERE r.event_id = e.id) AS registered
  FROM events e
`

function toEvent(row: EventRowWithCount): Event {
  return {
    ...row,
    seatsRemaining: Math.max(0, row.capacity - row.registered),
    isPast: Date.parse(row.date) < Date.now(),
  }
}

export async function listEvents(
  db: D1Database,
  options: { includePast?: boolean } = {},
): Promise<Event[]> {
  const rows = options.includePast
    ? await all<EventRowWithCount>(
        db,
        `${selectWithCount} ORDER BY e.date ASC`,
      )
    : await all<EventRowWithCount>(
        db,
        `${selectWithCount} WHERE e.date >= ? ORDER BY e.date ASC`,
        new Date().toISOString(),
      )
  return rows.map(toEvent)
}

export async function listEventsForOrganizer(
  db: D1Database,
  organizerId: number,
): Promise<Event[]> {
  const rows = await all<EventRowWithCount>(
    db,
    `${selectWithCount} WHERE e.organizer_id = ? ORDER BY e.date ASC`,
    organizerId,
  )
  return rows.map(toEvent)
}

export async function findEvent(
  db: D1Database,
  id: number,
): Promise<Event | null> {
  const row = await first<EventRowWithCount>(
    db,
    `${selectWithCount} WHERE e.id = ?`,
    id,
  )
  return row ? toEvent(row) : null
}

export async function findEventForOrganizer(
  db: D1Database,
  id: number,
  organizerId: number,
): Promise<Event | null> {
  const row = await first<EventRowWithCount>(
    db,
    `${selectWithCount} WHERE e.id = ? AND e.organizer_id = ?`,
    id,
    organizerId,
  )
  return row ? toEvent(row) : null
}

export async function createEvent(
  db: D1Database,
  input: EventInput,
  organizerId: number,
): Promise<Event> {
  const result = await run(
    db,
    `INSERT INTO events
       (organizer_id, title, description, date, location, category, capacity)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    organizerId,
    input.title,
    input.description,
    input.date,
    input.location,
    input.category,
    input.capacity,
  )
  const event = await findEvent(db, Number(result.meta.last_row_id))
  if (!event) throw new Error("Event was inserted but could not be read back.")
  return event
}

export type UpdateEventResult =
  | { ok: true; event: Event }
  | {
      ok: false
      reason: "not_found" | "capacity_below_registrations"
      registered?: number
    }

export async function updateEvent(
  db: D1Database,
  id: number,
  organizerId: number,
  input: EventInput,
): Promise<UpdateEventResult> {
  const existing = await findEventForOrganizer(db, id, organizerId)
  if (!existing) return { ok: false, reason: "not_found" }

  if (input.capacity < existing.registered) {
    return {
      ok: false,
      reason: "capacity_below_registrations",
      registered: existing.registered,
    }
  }

  await run(
    db,
    `UPDATE events
        SET title = ?, description = ?, date = ?, location = ?, category = ?, capacity = ?
      WHERE id = ? AND organizer_id = ?`,
    input.title,
    input.description,
    input.date,
    input.location,
    input.category,
    input.capacity,
    id,
    organizerId,
  )

  const event = await findEventForOrganizer(db, id, organizerId)
  if (!event) throw new Error("Event was updated but could not be read back.")
  return { ok: true, event }
}

export async function deleteEvent(
  db: D1Database,
  id: number,
  organizerId: number,
): Promise<boolean> {
  const result = await run(
    db,
    "DELETE FROM events WHERE id = ? AND organizer_id = ?",
    id,
    organizerId,
  )
  return result.meta.changes > 0
}

export type RegisterResult =
  | {
      ok: true
      registration: Attendee
      seatsRemaining: number
      alreadyRegistered: boolean
    }
  | { ok: false; reason: "not_found" | "event_past" | "full" }

async function existingRegistration(
  db: D1Database,
  eventId: number,
  email: string,
): Promise<RegisterResult> {
  const registration = await first<Attendee>(
    db,
    "SELECT * FROM registrations WHERE event_id = ? AND email = ?",
    eventId,
    email,
  )
  if (!registration) {
    throw new Error("Expected an existing registration but found none.")
  }
  const event = await findEvent(db, eventId)
  if (!event) throw new Error("Event vanished while reading registration.")

  return {
    ok: true,
    registration,
    seatsRemaining: event.seatsRemaining,
    alreadyRegistered: true,
  }
}

/**
 * One statement, so a seat can never be oversold: the insert only happens when
 * the event is still in the future and the current count is below capacity.
 */
export async function registerForEvent(
  db: D1Database,
  eventId: number,
  name: string,
  email: string,
): Promise<RegisterResult> {
  try {
    const result = await run(
      db,
      `INSERT INTO registrations (event_id, name, email)
       SELECT ?, ?, ?
        WHERE EXISTS (
                SELECT 1 FROM events WHERE id = ? AND date >= ?
              )
          AND (
                SELECT COUNT(*) FROM registrations WHERE event_id = ?
              ) < (
                SELECT capacity FROM events WHERE id = ?
              )`,
      eventId,
      name,
      email,
      eventId,
      new Date().toISOString(),
      eventId,
      eventId,
    )

    if (result.meta.changes > 0) {
      const registration = await first<Attendee>(
        db,
        "SELECT * FROM registrations WHERE event_id = ? AND email = ?",
        eventId,
        email,
      )
      const event = await findEvent(db, eventId)
      if (!registration || !event) {
        throw new Error("Registration was inserted but could not be read back.")
      }
      return {
        ok: true,
        registration,
        seatsRemaining: event.seatsRemaining,
        alreadyRegistered: false,
      }
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return existingRegistration(db, eventId, email)
    }
    throw error
  }

  const event = await findEvent(db, eventId)
  if (!event) return { ok: false, reason: "not_found" }
  if (event.isPast) return { ok: false, reason: "event_past" }
  return { ok: false, reason: "full" }
}

export async function listAttendees(
  db: D1Database,
  eventId: number,
): Promise<Attendee[]> {
  return all<Attendee>(
    db,
    "SELECT * FROM registrations WHERE event_id = ? ORDER BY created_at ASC",
    eventId,
  )
}
