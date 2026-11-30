import type { LabMessage } from "@shared/types"

import { all, first, hashToken, run, type D1Database } from "./d1"

/**
 * The lab has no SMTP provider. Every message Gather sends is written to the
 * outbox table. Disposable mailboxes on LAB_MAIL_DOMAIN can be read back with
 * their key, which gives players a real inbox without exposing anyone else's.
 */
export const LAB_MAIL_DOMAIN = "inbox.gather.lab"

function randomHex(bytes: number): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("")
}

export async function sendMail(
  db: D1Database,
  to: string,
  subject: string,
  body: string,
): Promise<void> {
  await run(
    db,
    "INSERT INTO outbox (to_address, subject, body) VALUES (?, ?, ?)",
    to.toLowerCase(),
    subject,
    body,
  )
}

export async function createMailbox(
  db: D1Database,
): Promise<{ address: string; key: string }> {
  const address = `${randomHex(5)}@${LAB_MAIL_DOMAIN}`
  const key = randomHex(24)
  await run(
    db,
    "INSERT INTO lab_mailboxes (address, key_hash) VALUES (?, ?)",
    address,
    await hashToken(key),
  )
  return { address, key }
}

export async function readMailbox(
  db: D1Database,
  key: string,
): Promise<{ address: string; messages: LabMessage[] } | null> {
  const mailbox = await first<{ address: string }>(
    db,
    "SELECT address FROM lab_mailboxes WHERE key_hash = ?",
    await hashToken(key),
  )
  if (!mailbox) return null

  const messages = await all<LabMessage>(
    db,
    `SELECT id, to_address, subject, body, created_at
       FROM outbox
      WHERE to_address = ?
      ORDER BY id DESC
      LIMIT 50`,
    mailbox.address,
  )
  return { address: mailbox.address, messages }
}
