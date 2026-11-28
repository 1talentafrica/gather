import type { HackathonBrief, TeamId } from "./types"

/**
 * The four hackathon briefs. Kept as data so the server and the modal render
 * exactly the same text, and so a team can be added without touching JSX.
 */
export const HACKATHON_BRIEFS: Record<TeamId, HackathonBrief> = {
  devs: {
    id: "devs",
    name: "Development",
    tagline: "Ship the features people will actually use — and make the product feel finished.",
    mission:
      "You are the product engineering team contracted to take Gather from a clean demo to a product that survives a real event. Work in the existing Hono + React + Cloudflare Workers + D1 codebase. Improve what is there; do not replace the core stack or restructure the project. Every feature must run on the free tier and must not weaken the safety rules that remain in place.",
    color: "#5b5bd6",
    tint: "#eef0ff",
    deliverables: [
      {
        title: "UI and UX polish pass",
        detail:
          "Audit every screen on phone and desktop. Improve layout, spacing, contrast, focus states, loading/empty/error states, form feedback, and the flow between pages. Fix the UI bugs already in the handover: the event form discards unsaved work when the dialog is dismissed, the attendee dialog can show stale data, and some auth error messages are not linked to their inputs. Find the rest yourself.",
        acceptance:
          "No horizontal scrolling at 320px; every control is keyboard reachable with a visible focus ring; every async view has a loading, empty, and error state; before/after screenshots are in the pull request.",
      },
      {
        title: "Waitlist with automatic promotion",
        detail:
          "When an event is full, capture people on a waitlist. When a seat is released, promote the next person in line and show them a confirmation. The organizer can see the queue.",
        acceptance:
          "An event can never be over capacity. Promotion is atomic, first-in-first-out, and visible on the event page.",
      },
      {
        title: "Self-service cancellation",
        detail:
          "Give every registration a private, signed cancellation link. Opening it releases the seat without an account and without exposing anyone else's details.",
        acceptance:
          "A valid link frees exactly one seat; an invalid or already-used link changes nothing and explains why.",
      },
      {
        title: "Add to calendar",
        detail:
          "Add a downloadable .ics file and a Google Calendar link to each event. Handle time zones correctly and escape the event text.",
        acceptance:
          "The downloaded file opens in Apple Calendar and Google Calendar at the correct local time.",
      },
      {
        title: "Organizer analytics",
        detail:
          "Build a small analytics view per event: registrations over time, fill rate, seats left, and a comparison against the organizer's other events. Use D1 queries, not a paid analytics service.",
        acceptance:
          "Numbers match the attendee list, load in under two seconds, and are scoped to the signed-in organizer.",
      },
      {
        title: "Attendee CSV export",
        detail:
          "Let an organizer export one event's attendee list as CSV. Protect against spreadsheet formula injection and keep the export scoped to their own event.",
        acceptance:
          "A different organizer cannot export the list. Cells beginning with =, +, - or @ are neutralised.",
      },
      {
        title: "Drafts and duplication",
        detail:
          "Add a draft/published state to events and a one-click duplicate action. Drafts never appear publicly and never accept registrations.",
        acceptance:
          "Drafts stay private, publishing is reversible, and a duplicate starts as a draft with no registrations.",
      },
    ],
    rules: [
      "Do not change the core structure or technology. Hono on Cloudflare Workers, React + Vite, Tailwind, and D1 stay. Do not add a second framework, a different database, a new hosting platform, or a parallel API layer. If you believe a structural change is required, raise it first — do not make it unilaterally.",
      "Do not change authentication, session handling, rate limiting, request limits, or security headers. Those are the security team's target for this exercise. If you spot a security problem, report it to the organiser instead of fixing it on your branch.",
      "Create your working branch before your first change: `git checkout -b team/devs` from `master`. Commit in small, reviewable commits and push only that branch. Do not commit or push directly to `master`.",
      "Open a pull request from `team/devs` into `master` when you are done. Keep the description short: what changed, what you tested, and what is still open. Do not merge without review.",
      "Add schema changes as a new file in migrations/. Never edit or delete an applied migration.",
      "Keep TypeScript strict. No any, no ignored errors, no silent fallbacks.",
      "Do not add a paid service, a paid API key, or a dependency that needs a credit card.",
      "Keep the public pages accessible: keyboard reachable, labelled inputs, visible focus, 4.5:1 contrast.",
      "Write at least one test per risky behaviour. A feature with no check is not done.",
      "Never log names, emails, passwords, or session tokens.",
    ],
    judged: [
      "A working demo on the deployed URL, not a local screenshot.",
      "UI and UX quality: clarity, accessibility, responsiveness, and no regressions in the core flows.",
      "Correctness under concurrency and retries: no oversell, no duplicate rows.",
      "Code shape: small functions, one source of truth, errors handled honestly.",
      "Respect for the existing architecture: no unapproved stack or structure changes.",
      "Branch discipline: work is on `team/devs`, commits are readable, and the pull request is easy to review.",
    ],
  },

  security: {
    id: "security",
    name: "Cyber Security",
    tagline: "Break it before someone else does — then prove the fix.",
    mission:
      "You are the security team contracted to test Gather before it is used by real people. Treat the deployed app and its API as the target. Find real, reproducible weaknesses, rate them honestly, and give the engineering team fixes they can actually apply. This build is intentionally running with weaker protections for the exercise — do not assume any control is present. Verify everything, try to bypass it, and report both what is missing and what holds.",
    color: "#c2410c",
    tint: "#fff2e8",
    deliverables: [
      {
        title: "Threat model",
        detail:
          "Map the app's assets, actors, trust boundaries, and data flows. Use STRIDE or an equivalent model. Cover the public site, organizer console, session cookie, D1 database, and deployment pipeline.",
        acceptance:
          "Every boundary has at least one plausible threat and one existing or proposed control.",
      },
      {
        title: "Penetration test report",
        detail:
          "For each finding record: title, severity (CVSS 3.1 vector and score), affected endpoint or screen, reproduction steps, redacted request/response evidence, impact, and a concrete remediation.",
        acceptance:
          "A developer who has never seen the finding can reproduce it and verify the fix from the report alone.",
      },
      {
        title: "Access-control matrix",
        detail:
          "Test anonymous, attendee, and organizer roles against every route. Attempt horizontal access (organizer A reading organizer B) and vertical access (attendee reaching organizer actions).",
        acceptance:
          "A table shows expected vs actual result for every route, including 401/403/404 behaviour.",
      },
      {
        title: "Abuse and resilience checks",
        detail:
          "Probe authentication limits, session expiry and fixation, request size limits, input validation, stored XSS, CSRF, open redirects, error leakage, and dependency risk.",
        acceptance:
          "Each area has a result, evidence, and a clear pass/fail judgement — including the passes.",
      },
      {
        title: "Executive summary",
        detail:
          "One page for a non-technical reader: what you tested, the most important risks, what is already solid, and the order in which to fix things.",
        acceptance:
          "No jargon without a plain-English explanation. No overstatement.",
      },
      {
        title: "Retest",
        detail:
          "After the development team ships fixes, rerun every finding and mark it fixed, partially fixed, or open. Add a short note on any regression.",
        acceptance:
          "Every original finding has a retest status and evidence.",
      },
    ],
    rules: [
      "Only test the staging or production URL provided in the brief. Do not test Cloudflare itself or any third party.",
      "Create your own accounts and data. Do not read, change, or delete another team's data.",
      "No denial-of-service, brute-force floods, spam, social engineering, or physical testing.",
      "Redact names, emails, cookies, and tokens in every screenshot and request capture.",
      "Stop immediately and report privately if you find exposed real personal data or a critical auth bypass.",
      "A finding without reproduction steps is a rumour, not a finding.",
    ],
    judged: [
      "Accuracy: no false positives, no severity inflation.",
      "Reproducibility: evidence and steps another person can follow.",
      "Quality of remediation advice, not just the discovery.",
      "Professionalism: scope respected, data protected, report readable.",
      "Coverage of the whole app, including the boring routes.",
    ],
  },

  automation: {
    id: "automation",
    name: "Automation",
    tagline: "Remove the manual steps. Spend nothing.",
    mission:
      "You are the automation team. Your job is to make Gather run itself: checks on every change, scheduled maintenance, backups, and alerts when something breaks. Everything must work on free tiers — GitHub Actions, Cloudflare Cron Triggers, and the existing D1 database. No paid email, no paid monitoring, no credit card.",
    color: "#047857",
    tint: "#e7f8f1",
    deliverables: [
      {
        title: "Continuous integration",
        detail:
          "Add a GitHub Actions workflow that runs type checking, the test suite, and a production build on every pull request and on main. Cache dependencies to keep it fast.",
        acceptance:
          "A failing type check or test blocks the pull request. A green run finishes in under five minutes.",
      },
      {
        title: "Scheduled D1 backup",
        detail:
          "Export the D1 database on a schedule, encrypt or at least timestamp the file, and keep recent copies as GitHub Actions artifacts. Document how to restore one.",
        acceptance:
          "A restore from yesterday's artifact produces a working local database. Old artifacts expire automatically.",
      },
      {
        title: "Maintenance cron",
        detail:
          "Use a Cloudflare Cron Trigger to expire old sessions, clean stale rate-limit rows, and archive events that have finished. Make every job idempotent.",
        acceptance:
          "Running the job twice changes nothing the second time. A failed run is visible in the logs.",
      },
      {
        title: "Uptime and smoke checks",
        detail:
          "A scheduled workflow calls the health and public events endpoints every 15 minutes. On failure it opens or updates a single GitHub issue with the response and timestamp.",
        acceptance:
          "A deliberately broken endpoint creates one issue, not one per check. Recovery closes or comments on it.",
      },
      {
        title: "Weekly digest",
        detail:
          "Compute the week's numbers (new events, registrations, seats filled, team sign-ups) and post them to a free Discord or Slack webhook. No paid email provider.",
        acceptance:
          "The message is readable, links to the app, and does not post twice for the same week.",
      },
      {
        title: "One-command demo reset",
        detail:
          "Make it trivial to rebuild local data for a demo: reset local D1, apply migrations, seed, and start the app. Script it and document it.",
        acceptance:
          "A new contributor can go from clone to working demo with two commands.",
      },
    ],
    rules: [
      "Free tiers only. If it needs a credit card, it is out of scope.",
      "Secrets belong in GitHub Actions secrets or Cloudflare secrets — never in the repo, logs, or screenshots.",
      "Scheduled jobs must be idempotent and must not double-post, double-charge, or double-delete.",
      "Every workflow needs a timeout and a clear failure message.",
      "Do not run destructive jobs against production without an explicit, documented guard.",
      "Keep the total runtime and storage inside the free allowance and say what the limits are.",
    ],
    judged: [
      "Does it actually run unattended? Show the run history.",
      "Reliability: timeouts, retries, and duplicate protection.",
      "Observability: can a teammate tell what happened and why?",
      "Cost: zero, with the free-tier limits stated.",
      "Documentation a non-automation engineer can follow.",
    ],
  },

  creatives: {
    id: "creatives",
    name: "Creatives",
    tagline: "Make people stop scrolling and show up.",
    mission:
      "You are the creative team. Gather needs a coherent look, a launch campaign, and materials for the day itself. Everything you make should feel like one brand, work on a phone, and tell the truth about the event. You own the words and the visuals, not the product code.",
    color: "#a21caf",
    tint: "#fbeaff",
    deliverables: [
      {
        title: "Brand kit",
        detail:
          "Logo lockups (light, dark, mark-only), colour palette with hex values, type scale, spacing rules, and a short do/don't sheet. Build on the product's existing indigo identity rather than replacing it.",
        acceptance:
          "A teammate can make a new asset without asking which font, colour, or logo to use.",
      },
      {
        title: "Event poster system",
        detail:
          "Three templates — square feed, 9:16 story, and A4 print — plus one fully filled example for Hackathon Opening Night. Keep the title, date, venue, and QR code in fixed safe zones.",
        acceptance:
          "All three sizes are exported at print/screen resolution with editable source files.",
      },
      {
        title: "Social launch kit",
        detail:
          "A five-post carousel, three story frames, profile banner, and captions with hashtags. Cover what the hackathon is, the four teams, the schedule, and the call to register.",
        acceptance:
          "The set reads as one campaign, fits each platform's crop, and includes alt text for every image.",
      },
      {
        title: "Landing page copy",
        detail:
          "Write three headline options, a subhead, button microcopy, and a short 'what you'll do' section for the four teams. Give the developer one recommended option.",
        acceptance:
          "The copy fits the existing layout, avoids hype, and says what happens next.",
      },
      {
        title: "30–45 second promo",
        detail:
          "A phone-first vertical video with captions, licensed or original music, and a clear end card. Show the app, the room, and the four teams — not stock footage of people high-fiving.",
        acceptance:
          "It is watchable with sound off, has a legible end card, and every asset is licensed for use.",
      },
      {
        title: "On-site and follow-up pack",
        detail:
          "Welcome signage, wayfinding, team table signs, name-badge template, a shot list for the photographer, and a thank-you post. Include a simple consent note for photos.",
        acceptance:
          "Files are print-ready, the shot list is time-boxed, and the consent note is plain English.",
      },
    ],
    rules: [
      "Use original work or assets with a clear licence. Record the source and licence for every third-party asset.",
      "Design mobile-first. Check every asset at 100% zoom and at thumbnail size.",
      "Meet WCAG AA contrast for text over colour and images.",
      "No fake testimonials, fake attendee numbers, or claims the product cannot support.",
      "Export at the right size and keep editable source files in the shared drive.",
      "Names, spellings, dates, and venues must match the app exactly.",
    ],
    judged: [
      "Clarity: a stranger understands the event in three seconds.",
      "Craft: typography, spacing, image quality, and consistency.",
      "Channel fit: each asset looks native where it will be posted.",
      "Originality: distinctive without being confusing.",
      "Practicality: files are organised, editable, and ready to publish.",
    ],
  },
}

export const TEAM_ORDER: TeamId[] = ["devs", "security", "automation", "creatives"]
