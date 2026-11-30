-- Attendee accounts, password recovery, and the lab mail catcher.
-- Applied with: wrangler d1 migrations apply gather (tracked, runs once).

-- Accounts now have a role. Existing rows are the seeded organizers.
ALTER TABLE organizers ADD COLUMN role TEXT NOT NULL DEFAULT 'organizer'
  CHECK (role IN ('attendee', 'organizer'));

CREATE INDEX IF NOT EXISTS idx_organizers_role ON organizers (role);

-- One-time password reset codes. Only the SHA-256 of the code is stored.
CREATE TABLE IF NOT EXISTS password_resets (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  organizer_id INTEGER NOT NULL REFERENCES organizers (id) ON DELETE CASCADE,
  code_hash    TEXT    NOT NULL,
  attempts     INTEGER NOT NULL DEFAULT 0,
  expires_at   INTEGER NOT NULL,
  used_at      INTEGER,
  created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_password_resets_organizer ON password_resets (organizer_id);

-- Outgoing mail. Gather has no SMTP provider in the lab, so every message
-- lands here. Only disposable @inbox.gather.lab mailboxes can be read back.
CREATE TABLE IF NOT EXISTS outbox (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  to_address TEXT    NOT NULL,
  subject    TEXT    NOT NULL,
  body       TEXT    NOT NULL,
  created_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_outbox_to ON outbox (to_address);

CREATE TABLE IF NOT EXISTS lab_mailboxes (
  address    TEXT PRIMARY KEY,
  key_hash   TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
