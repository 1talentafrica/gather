# Hackathon security lab

This build is deliberately **not hardened**. The security team needs real
findings for the pen-test exercise, so the controls added after the engineering
review are switched off in production.

The code still contains the hardened paths. A single flag restores them.

## What is deliberately relaxed

| Control | Current behaviour |
| --- | --- |
| Security headers | API responses do not send CSP, `nosniff`, `X-Frame-Options`, referrer policy, permissions policy, HSTS, or `no-store`. Static responses have no `_headers` file. |
| Request size | The 48 KB body limit is not applied. |
| Rate limiting | Login, signup, and team-brief endpoints have no shared counter. |
| Session cookie | The app does not request `Secure`. Cloudflare's edge may add it on HTTPS, so verify the raw app behaviour locally. |
| Login timing | Unknown emails return before the dummy password check. |
| Demo account | `organizer@gather.local` / `organizer` is active and displayed on the login page. |
| Session storage | Sessions are still in D1 (this was a reliability change, not a security fix). |

## What is still in place

- Parameterized SQL everywhere.
- React escaping; no raw HTML rendering.
- Organizer ownership checks on events and attendees.
- Capacity safety (conditional insert + D1 trigger).
- Password hashing with PBKDF2 and a per-account salt.
- Input validation with Zod.
- D1-only database access (no public database endpoint).
- A 12-hour session expiry.

These are intentionally left correct so the security team can report both
findings and passes, and so a mistake in one area does not expose the whole app.

## Restore the hardened build after the hackathon

1. In `wrangler.toml`, set:

   ```toml
   HARDENED = "true"
   ```

2. Restore the static security headers:

   ```bash
   cp docs/_headers.hardened public/_headers
   ```

3. Remove the known demo password from the seed. In `scripts/build-seed.mjs`,
   replace the demo credentials with a generated password, then regenerate and
   update the demo row. The safest option is to delete the demo organizer and
   publish the app with no seeded account.

4. Run:

   ```bash
   npm run check
   npm run deploy
   ```

5. Confirm the API no longer returns the demo credentials and the login page no
   longer displays them.

## Hardened behaviours by flag

| `HARDENED` | Behaviour |
| --- | --- |
| `"false"` | Weak lab build. This is what production currently runs. |
| missing or any other value | Hardened build. Safe default. |

Do not use this branch with real attendee data.

## Edge behaviour to know about

Cloudflare sits in front of the Worker. In testing, the edge:

- added `Secure` to the session cookie even though the app did not request it;
- returned `403` after repeated login attempts before the app saw them.

That is real protection, but it hides the app-level weaknesses from a
single-IP test. For the rate-limit and cookie findings, run the app locally with
`npm run dev`, or test from several source addresses and report the edge
behaviour separately.
