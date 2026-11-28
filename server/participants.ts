import {
  TEAM_IDS,
  type Participant,
  type TeamCounts,
  type TeamId,
} from "@shared/types"

import { all, first, hashToken, run, type D1Database } from "./d1"

export interface ParticipantInput {
  name: string
  team: TeamId
}

function randomToken(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("")
}

export async function findParticipantByToken(
  db: D1Database,
  token: string,
): Promise<Participant | null> {
  return first<Participant>(
    db,
    "SELECT id, name, team, created_at FROM participants WHERE token_hash = ?",
    await hashToken(token),
  )
}

export async function createParticipant(
  db: D1Database,
  input: ParticipantInput,
): Promise<{ participant: Participant; token: string }> {
  const token = randomToken()
  const result = await run(
    db,
    "INSERT INTO participants (name, team, token_hash) VALUES (?, ?, ?)",
    input.name,
    input.team,
    await hashToken(token),
  )
  const participant = await first<Participant>(
    db,
    "SELECT id, name, team, created_at FROM participants WHERE id = ?",
    Number(result.meta.last_row_id),
  )
  if (!participant) {
    throw new Error("Participant was inserted but could not be read back.")
  }
  return { participant, token }
}

export async function updateParticipant(
  db: D1Database,
  id: number,
  input: ParticipantInput,
): Promise<Participant | null> {
  await run(
    db,
    "UPDATE participants SET name = ?, team = ? WHERE id = ?",
    input.name,
    input.team,
    id,
  )
  return first<Participant>(
    db,
    "SELECT id, name, team, created_at FROM participants WHERE id = ?",
    id,
  )
}

export async function teamCounts(db: D1Database): Promise<TeamCounts> {
  const rows = await all<{ team: string; count: number }>(
    db,
    "SELECT team, COUNT(*) AS count FROM participants GROUP BY team",
  )

  const teams = Object.fromEntries(TEAM_IDS.map((id) => [id, 0])) as Record<
    TeamId,
    number
  >
  let total = 0
  for (const row of rows) {
    if (row.team in teams) {
      teams[row.team as TeamId] = row.count
      total += row.count
    }
  }
  return { total, teams }
}

export async function listParticipants(
  db: D1Database,
): Promise<Participant[]> {
  return all<Participant>(
    db,
    `SELECT id, name, team, created_at
       FROM participants
      ORDER BY created_at DESC
      LIMIT 200`,
  )
}
