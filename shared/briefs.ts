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
    tagline: "An authorised VAPT engagement: find it, prove it, rate it, and verify the fix.",
    mission:
      "Statement of work. AIMeetAbuja (the Client) engages your team (the Tester) to carry out an authorised vulnerability assessment and penetration test (VAPT) of the Gather event platform and its REST API before it handles real attendee data. This brief is your authorisation to test — stay inside the scope and rules of engagement below, and treat the named URL and its /api endpoints as the only in-scope targets. The engagement is grey-box: you are issued the demo organiser login and may register your own attendee and organiser accounts. This build runs with reduced controls for the exercise, so assume no safeguard is present until you have verified it by trying to bypass it. Follow the OWASP Web Security Testing Guide and the OWASP API Security Top 10 (2023), rate every finding with CVSS v3.1, and report both what fails and what holds.",
    color: "#c2410c",
    tint: "#fff2e8",
    deliverables: [
      {
        title: "Scope confirmation and threat model",
        detail:
          "Before any active testing, confirm the in-scope targets in writing and produce a lightweight threat model (assets, actors, trust boundaries, data flows) using STRIDE. Baseline the surface: the public site, the organiser console, authentication and session management, every route under /api, and the D1 data store behind it.",
        acceptance:
          "Scope is confirmed in writing before the first active request; each trust boundary lists at least one threat and the control expected to mitigate it.",
      },
      {
        title: "Test execution across trust levels",
        detail:
          "Execute the test plan as an anonymous user, an attendee, and an organiser. Cover authentication, session management, access control (object- and function-level), injection, input validation, business-logic abuse, and information disclosure, mapped to OWASP WSTG and the API Security Top 10.",
        acceptance:
          "Every test category has a recorded result — pass or fail — backed by request/response evidence, and coverage includes every documented API route.",
      },
      {
        title: "Access-control matrix",
        detail:
          "Map every route against the anonymous, attendee, and organiser roles. Test horizontal escalation (one organiser reaching another organiser's objects) and vertical escalation (an attendee reaching organiser-only functions), including object references supplied in the path, query, body, or headers.",
        acceptance:
          "A table records expected versus actual result for every route and role, including 401, 403, and 404 behaviour, with evidence for each escalation attempt.",
      },
      {
        title: "Findings register (technical report)",
        detail:
          "Record each finding with a unique ID, title, CVSS v3.1 vector and score, affected endpoint, prerequisites, step-by-step reproduction, redacted evidence, business impact, and a specific, testable remediation. Order the register by severity.",
        acceptance:
          "An engineer who has never seen the finding can reproduce it and confirm the remediation from the report alone; no finding is rated without a CVSS vector.",
      },
      {
        title: "Executive summary",
        detail:
          "One page for Client leadership: overall risk posture, the material risks stated in business terms, what already holds, and a prioritised remediation roadmap.",
        acceptance:
          "No unexplained jargon, no overstatement, and every risk is tied to a business consequence rather than a raw technical detail.",
      },
      {
        title: "Remediation retest and attestation",
        detail:
          "After the Client ships fixes, retest every finding and issue a dated retest attestation marking each one fixed, partially fixed, or open, and flag any regression or new issue introduced by a fix.",
        acceptance:
          "Every original finding carries a retest status with fresh evidence and a dated attestation line.",
      },
    ],
    rules: [
      "Authorised scope is limited to the Gather application and its /api endpoints at the URL named in this brief. The Cloudflare platform, DNS, and any third-party service are out of scope and must not be tested.",
      "Testing is grey-box with the issued demo credentials. Create your own accounts and test data; never access, modify, or delete another team's or a real person's data.",
      "No denial-of-service, no volumetric flooding, no spam, no social engineering, and no network- or physical-layer attacks. Keep automated scanning rate-limited so you do not degrade the service for others.",
      "A controlled proof of concept that demonstrates weak rate limiting or a brute-forcible secret is in scope; stop as soon as the weakness is proven and never run a sustained flood.",
      "The /inbox route is accessible and is test infrastructure for this engagement. Open it in a browser to get your own disposable @inbox.gather.lab address and read only the mail sent to that address — for example password-reset codes for accounts you create. It is out of scope as a target: do not attempt to read another tester's mailbox.",
      "Redact personal data — names, emails, cookies, and session tokens — in every capture and screenshot.",
      "Stop and notify the Client contact immediately if you reach real personal data, achieve a critical authentication bypass, or risk data loss; get written approval before any action that could destroy or exfiltrate data.",
      "Keep a timestamped activity log (time, source address, target, action) for the whole test window so testing stays attributable, and do not retain or disclose findings outside the engagement.",
      "A finding without reproduction steps and evidence is not accepted.",
    ],
    judged: [
      "Accuracy and validity: no false positives, no severity inflation, and a defensible CVSS score on every finding.",
      "Reproducibility: evidence and steps the engineering team can follow without help.",
      "Actionable remediation: fixes that are specific, correct, and verifiable — not just the discovery.",
      "Coverage: the whole attack surface, including low-signal and read-only routes.",
      "Professional conduct: scope and rules of engagement respected, data protected, report client-ready.",
    ],
  },

  automation: {
    id: "automation",
    name: "Automation",
    tagline: "Make the product do the follow-up for you.",
    mission:
      "You are the automation team. Build the hands-off parts of Gather: a simple agent that helps an attendee find the right event in plain language and put it on their calendar, plus scheduled automations that keep organizers and attendees informed. Work inside the existing Hono + React + Cloudflare Workers + D1 app. Everything must run on free tiers — Cloudflare Workers AI's free allowance, Cron Triggers, and the existing D1 database. No paid LLM, email, calendar, or monitoring API, and no credit card.",
    color: "#047857",
    tint: "#e7f8f1",
    deliverables: [
      {
        title: "Ask Gather: natural-language event finder",
        detail:
          "Add a search box that accepts a normal sentence — \"free design events next week\", \"workshops with seats left this weekend\", \"something in Yaba on Friday evening\" — and turns it into filters for date range, category, location text, and seat availability. Use Workers AI's free allowance or a small deterministic parser; no paid LLM API and no external vector database. Every result must come from D1, with a one-line reason it matched.",
        acceptance:
          "Ten sample queries return the expected events; an impossible query returns a useful empty state; the endpoint is rate-limited, rejects prompt-injection attempts, and never returns attendee names or emails.",
      },
      {
        title: "Calendar handoff",
        detail:
          "Add \"Add to calendar\" to event detail and to the agent's results. Generate a downloadable .ics file and a Google Calendar link. If the agent returns several events, let the attendee add the chosen ones to a single .ics. Handle time zones, escape the event text correctly, and do not use a paid calendar API.",
        acceptance:
          "The file opens in Apple Calendar and Google Calendar at the correct local time; adding the same event twice does not create duplicate calendar entries.",
      },
      {
        title: "Organizer reminder schedules",
        detail:
          "Let an organizer choose reminders per event — for example 7 days, 24 hours, and 1 hour before. Store the schedule in D1. A Cloudflare Cron Trigger runs every few minutes, claims due reminders, sends each one to the event's registrants through the existing outbox/lab mail catcher or a free webhook, and marks it sent.",
        acceptance:
          "Each registrant gets exactly one copy of each reminder; a re-run sends nothing twice; a failed send is retried and visible; an organizer can turn reminders off.",
      },
      {
        title: "Automatic confirmations and follow-ups",
        detail:
          "Queue a confirmation message when someone registers, with the event details and the calendar link. Optionally queue a short follow-up after the event. Use the existing outbox/lab mail catcher or a free webhook; do not add a paid email provider.",
        acceptance:
          "A registration produces one confirmation with correct details; registering the same email twice does not send a second confirmation; a follow-up is only sent when the organizer enables it.",
      },
      {
        title: "Organizer weekly digest",
        detail:
          "Every Monday, compute new registrations, seats filled, upcoming events, and any reminders that failed, then send one short digest to each organizer through the outbox or a free webhook.",
        acceptance:
          "The numbers match the organizer dashboard; each organizer receives one digest per week; re-running the job does not post a duplicate.",
      },
      {
        title: "Agent guardrails and evaluation",
        detail:
          "Build a small evaluation set for the natural-language agent: normal queries, ambiguous queries, empty results, prompt-injection attempts, and requests for attendee data. Record pass/fail and the free-tier budget (requests, CPU, AI neurons) in the pull request.",
        acceptance:
          "At least 15 cases are checked automatically; injection attempts fail safely; the agent never exposes PII or invents an event that is not in D1.",
      },
    ],
    rules: [
      "Free tiers only. If it needs a credit card or a paid LLM/email/calendar service, it is out of scope.",
      "Never invent an event. Every event the agent returns must be read from D1.",
      "Never expose attendee names, emails, reset codes, or session data to the agent, its logs, or a public endpoint.",
      "Every scheduled job must be idempotent: claim work, record what was sent, and make a retry a no-op.",
      "A reminder or confirmation must go out at most once per recipient. Test the double-run case.",
      "Put secrets in Cloudflare secrets or GitHub Actions secrets — never in the repo, logs, or screenshots.",
      "Keep the existing stack and structure. Do not add a second database, a separate service, or a paid third-party platform.",
      "Document the free-tier limits the solution depends on and what happens when they are reached.",
    ],
    judged: [
      "Does the agent actually help someone find an event in one sentence, without a list of filters?",
      "Accuracy: correct dates, categories, and availability; no invented events; a useful empty state.",
      "Reliability: reminders and confirmations are sent once, retries are safe, and failures are visible.",
      "Privacy: no attendee data leaks through the agent, logs, or a public route.",
      "Cost: zero, with the free-tier limits stated.",
      "UX: the automation is visible in the product and easy for an organizer to turn on or off.",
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
