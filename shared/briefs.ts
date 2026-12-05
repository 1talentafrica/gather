import type { BriefFaq, BriefLink, HackathonBrief, TeamId } from "./types"

/** Shared links, declared once so every brief points at the same place. */
const LINK = {
  repo: { label: "Gather repo", href: "https://github.com/1talentafrica/gather" },
  localSetup: {
    label: "Local setup (README)",
    href: "https://github.com/1talentafrica/gather#local-development",
  },
  live: { label: "Live app", href: "https://gather.joshuaokechukwu001.workers.dev" },
  inbox: {
    label: "/inbox",
    href: "https://gather.joshuaokechukwu001.workers.dev/inbox",
  },
  opencode: {
    label: "OpenCode setup guide",
    href: "https://drive.google.com/file/d/1Mg3WRuPJNJmw20Dsk7SKlsaXALz4cqgG/view?usp=sharing",
  },
  demoLogin: {
    label: "Demo organizer login",
    href: "https://gather.joshuaokechukwu001.workers.dev/login",
  },
  branches: {
    label: "Git branch basics",
    href: "https://docs.github.com/en/get-started/using-git/about-git",
  },
  hono: { label: "Hono docs", href: "https://hono.dev/docs/" },
  workers: {
    label: "Cloudflare Workers",
    href: "https://developers.cloudflare.com/workers/",
  },
  d1: { label: "Cloudflare D1", href: "https://developers.cloudflare.com/d1/" },
  d1Migrations: {
    label: "D1 migrations",
    href: "https://developers.cloudflare.com/d1/reference/migrations/",
  },
  react: { label: "React", href: "https://react.dev/learn" },
  tailwind: { label: "Tailwind CSS", href: "https://tailwindcss.com/docs" },
  shadcn: { label: "shadcn/ui", href: "https://ui.shadcn.com/docs" },
  ical: { label: "iCalendar", href: "https://icalendar.org/" },
  googleCalendar: {
    label: "Google Calendar links",
    href: "https://support.google.com/calendar/answer/41207",
  },
  webCrypto: {
    label: "Web Crypto API",
    href: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API",
  },
  zod: { label: "Zod", href: "https://zod.dev/" },
  csvInjection: {
    label: "OWASP CSV injection",
    href: "https://owasp.org/www-community/attacks/CSV_Injection",
  },
  wcag: {
    label: "WCAG 2.2 quick reference",
    href: "https://www.w3.org/WAI/WCAG22/quickref/",
  },
  owaspWstg: {
    label: "OWASP WSTG",
    href: "https://owasp.org/www-project-web-security-testing-guide/",
  },
  owaspApi: {
    label: "OWASP API Top 10",
    href: "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
  },
  cvss: {
    label: "CVSS 3.1 calculator",
    href: "https://www.first.org/cvss/calculator/3.1",
  },
  burp: {
    label: "Burp Suite Community",
    href: "https://portswigger.net/burp/communitydownload",
  },
  zap: { label: "OWASP ZAP", href: "https://www.zaproxy.org/download/" },
  curl: { label: "curl docs", href: "https://curl.se/docs/" },
  postman: { label: "Postman", href: "https://www.postman.com/downloads/" },
  devtools: {
    label: "Chrome DevTools",
    href: "https://developer.chrome.com/docs/devtools/",
  },
  stride: {
    label: "STRIDE threat model",
    href: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats",
  },
  n8n: { label: "n8n docs", href: "https://docs.n8n.io/" },
  make: { label: "Make help", href: "https://www.make.com/en/help" },
  zapier: { label: "Zapier help", href: "https://help.zapier.com/hc/en-us" },
  aiStudio: { label: "Google AI Studio", href: "https://aistudio.google.com/" },
  workersAi: {
    label: "Cloudflare Workers AI",
    href: "https://developers.cloudflare.com/workers-ai/",
  },
  cron: {
    label: "Cloudflare Cron Triggers",
    href: "https://developers.cloudflare.com/workers/configuration/cron-triggers/",
  },
  webhook: { label: "webhook.site", href: "https://webhook.site/" },
  claude: { label: "Claude", href: "https://claude.ai/" },
  gemini: { label: "Gemini", href: "https://gemini.google.com/" },
  chatgpt: { label: "ChatGPT", href: "https://chatgpt.com/" },
  flow: { label: "Google Flow", href: "https://labs.google/flow" },
  kling: { label: "Kling", href: "https://klingai.com/" },
  suno: { label: "Suno", href: "https://suno.com/" },
  capcut: { label: "CapCut", href: "https://www.capcut.com/" },
  canva: { label: "Canva", href: "https://www.canva.com/" },
  mixkit: { label: "Mixkit (free music/SFX)", href: "https://mixkit.co/" },
  youtubeAi: {
    label: "YouTube AI disclosure",
    href: "https://support.google.com/youtube/answer/14328491",
  },
} satisfies Record<string, BriefLink>

function commonFaqs(extra: BriefFaq[] = []): BriefFaq[] {
  return [
    {
      question: "How do I set up the repo and run it locally?",
      answer:
        "Clone the repo, run `npm install`, then `npm run dev`. That applies the local D1 migrations and seed, starts the API on :8788 and the UI on :5173. You need Node.js 20 or newer. If your task does not touch code, use the live app instead.",
      links: [LINK.repo, LINK.localSetup, LINK.live],
    },
    {
      question: "What is `/inbox` and when should I use it?",
      answer:
        "It is the lab mail catcher. Open `/inbox` in your browser to get a disposable `@inbox.gather.lab` address for that browser. It shows only mail sent to that address. Use it for password-reset codes and test messages for accounts you create. It is test infrastructure, not a target — do not try to read another tester's mailbox.",
      links: [LINK.inbox],
    },
    {
      question: "What do I need before I start?",
      answer:
        "An AI coding agent is recommended: set up OpenCode with the guide below. You also need a GitHub account with access to the repo, Node.js 20+ if you run it locally, a browser, and free accounts for the tools in this brief. Nothing here needs a paid plan or a credit card. For the lab, sign in with the demo organizer account `organizer@gather.local` / `organizer`.",
      links: [LINK.opencode, LINK.repo, LINK.demoLogin],
    },
    ...extra,
  ]
}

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
    tools: [
      LINK.hono,
      LINK.workers,
      LINK.d1,
      LINK.react,
      LINK.tailwind,
      LINK.shadcn,
      LINK.ical,
      LINK.webCrypto,
      LINK.zod,
      LINK.branches,
    ],
    faqs: commonFaqs([
      {
        question: "Which branch do I work on?",
        answer:
          "Create `team/devs` from `master` before your first change. Commit there in small steps, push only that branch, and open a pull request into `master`. Do not commit directly to `master`.",
        links: [LINK.repo, LINK.branches],
      },
      {
        question: "How do I know my work is ready?",
        answer:
          "Run `npm run check` before you push. It runs the type check, the tests, and the production build. A feature with no test or no manual verification is not done.",
        links: [LINK.localSetup],
      },
    ]),
    deliverables: [
      {
        title: "UI and UX polish pass",
        detail:
          "Audit every screen on phone and desktop. Improve layout, spacing, contrast, focus states, loading/empty/error states, form feedback, and the flow between pages. Fix the UI bugs already in the handover: the event form discards unsaved work when the dialog is dismissed, the attendee dialog can show stale data, and some auth error messages are not linked to their inputs. Find the rest yourself.",
        acceptance:
          "No horizontal scrolling at 320px; every control is keyboard reachable with a visible focus ring; every async view has a loading, empty, and error state; before/after screenshots are in the pull request.",
        links: [LINK.tailwind, LINK.shadcn, LINK.wcag],
      },
      {
        title: "Waitlist with automatic promotion",
        detail:
          "When an event is full, capture people on a waitlist. When a seat is released, promote the next person in line and show them a confirmation. The organizer can see the queue.",
        acceptance:
          "An event can never be over capacity. Promotion is atomic, first-in-first-out, and visible on the event page.",
        links: [LINK.d1, LINK.d1Migrations],
      },
      {
        title: "Attendee invitation links",
        detail:
          "After someone registers, show a \"Share invite\" action that copies a link to the event with a signed referral token tied to their registration. When a friend opens it, the event page shows who invited them; they still register through the normal form. The link must not bypass capacity, duplicate rules, or event visibility. The organizer can see how many registrations arrived through each attendee's link.",
        acceptance:
          "A copied link opens the correct event, names the inviter, and records the referral on successful registration. A tampered or expired token grants nothing, and a referral link never exposes a private event.",
        links: [LINK.webCrypto, LINK.d1, LINK.hono],
      },
      {
        title: "Private events and guest-list admission",
        detail:
          "Let an organizer mark an event as private and paste or import a guest list of emails. Private events never appear in the public list or search. The organizer gets one high-entropy invite link per private event to share manually — the app does not send email yet. When an invitee opens the link, they enter their email; the server checks it against the guest list before showing the registration form. A match admits them and records the registration; a miss gets a clear, non-enumerating message. The organizer sees invited, admitted, and remaining guests.",
        acceptance:
          "A private event is invisible to the public and to search. The invite link never exposes the guest list. A listed email can register once; an unlisted email cannot. The organizer can add and remove guests and sees who has been admitted.",
        links: [LINK.d1, LINK.d1Migrations, LINK.zod, LINK.webCrypto],
      },
      {
        title: "Self-service cancellation",
        detail:
          "Give every registration a private, signed cancellation link. Opening it releases the seat without an account and without exposing anyone else's details.",
        acceptance:
          "A valid link frees exactly one seat; an invalid or already-used link changes nothing and explains why.",
        links: [LINK.webCrypto, LINK.hono],
      },
      {
        title: "Add to calendar",
        detail:
          "Add a downloadable .ics file and a Google Calendar link to each event. Handle time zones correctly and escape the event text.",
        acceptance:
          "The downloaded file opens in Apple Calendar and Google Calendar at the correct local time.",
        links: [LINK.ical, LINK.googleCalendar],
      },
      {
        title: "Organizer analytics",
        detail:
          "Build a small analytics view per event: registrations over time, fill rate, seats left, and a comparison against the organizer's other events. Use D1 queries, not a paid analytics service.",
        acceptance:
          "Numbers match the attendee list, load in under two seconds, and are scoped to the signed-in organizer.",
        links: [LINK.d1],
      },
      {
        title: "Attendee CSV export",
        detail:
          "Let an organizer export one event's attendee list as CSV. Protect against spreadsheet formula injection and keep the export scoped to their own event.",
        acceptance:
          "A different organizer cannot export the list. Cells beginning with =, +, - or @ are neutralised.",
        links: [LINK.csvInjection],
      },
      {
        title: "Drafts and duplication",
        detail:
          "Add a draft/published state to events and a one-click duplicate action. Drafts never appear publicly and never accept registrations.",
        acceptance:
          "Drafts stay private, publishing is reversible, and a duplicate starts as a draft with no registrations.",
        links: [LINK.d1Migrations],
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
      "Statement of work. AIMeetAbuja (the Client) engages your team (the Tester) to carry out an authorised vulnerability assessment and penetration test (VAPT) of the Gather event platform and its REST API before it handles real attendee data. This brief is your authorisation to test — stay inside the scope and rules of engagement below, and treat the named URL and its /api endpoints as the only in-scope targets. The engagement is grey-box: you are issued the demo organiser login and may register your own attendee and organiser accounts. This build runs with reduced controls for the exercise, so assume no safeguard is present until you have verified it by trying to bypass it. Follow the OWASP Web Security Testing Guide and the OWASP API Security Top 10 (2023), rate every finding with CVSS v3.1, and report both what fails and what holds. The environment has no real email provider: a built-in lab inbox is available at /inbox (API: /api/lab/mailboxes) where you can provision a disposable @inbox.gather.lab address and read any mail the platform sends to it.",
    color: "#c2410c",
    tint: "#fff2e8",
    tools: [
      LINK.owaspWstg,
      LINK.owaspApi,
      LINK.cvss,
      LINK.burp,
      LINK.zap,
      LINK.curl,
      LINK.postman,
      LINK.devtools,
    ],
    faqs: commonFaqs([
      {
        question: "How do I get into the app?",
        answer:
          "Use the issued demo organizer account `organizer@gather.local` / `organizer`, or create your own attendee and organizer accounts. The lab build intentionally runs with weaker protections. Do not use real personal data.",
        links: [LINK.demoLogin, LINK.live],
      },
      {
        question: "What is out of scope?",
        answer:
          "Cloudflare itself, DNS, third-party services, denial-of-service, volumetric flooding, spam, social engineering, and any real person's data are out of scope. `/inbox` is a test tool, not a target.",
        links: [LINK.inbox],
      },
      {
        question: "Where do I send a critical finding?",
        answer:
          "Stop testing and notify the organizer privately. Do not post it publicly, and do not access, change, or exfiltrate data to prove it. A critical finding needs a private channel, not a public demo.",
      },
    ]),
    deliverables: [
      {
        title: "Scope confirmation and threat model",
        detail:
          "Before any active testing, confirm the in-scope targets in writing and produce a lightweight threat model (assets, actors, trust boundaries, data flows) using STRIDE. Baseline the surface: the public site, the organiser console, authentication and session management, every route under /api, and the D1 data store behind it.",
        acceptance:
          "Scope is confirmed in writing before the first active request; each trust boundary lists at least one threat and the control expected to mitigate it.",
        links: [LINK.owaspWstg, LINK.stride, LINK.owaspApi],
      },
      {
        title: "Test execution across trust levels",
        detail:
          "Execute the test plan as an anonymous user, an attendee, and an organiser. Cover authentication, session management, access control (object- and function-level), injection, input validation, business-logic abuse, and information disclosure, mapped to OWASP WSTG and the API Security Top 10.",
        acceptance:
          "Every test category has a recorded result — pass or fail — backed by request/response evidence, and coverage includes every documented API route.",
        links: [LINK.owaspWstg, LINK.owaspApi],
      },
      {
        title: "Access-control matrix",
        detail:
          "Map every route against the anonymous, attendee, and organiser roles. Test horizontal escalation (one organiser reaching another organiser's objects) and vertical escalation (an attendee reaching organiser-only functions), including object references supplied in the path, query, body, or headers.",
        acceptance:
          "A table records expected versus actual result for every route and role, including 401, 403, and 404 behaviour, with evidence for each escalation attempt.",
        links: [LINK.owaspWstg, LINK.burp],
      },
      {
        title: "Findings register (technical report)",
        detail:
          "Record each finding with a unique ID, title, CVSS v3.1 vector and score, affected endpoint, prerequisites, step-by-step reproduction, redacted evidence, business impact, and a specific, testable remediation. Order the register by severity.",
        acceptance:
          "An engineer who has never seen the finding can reproduce it and confirm the remediation from the report alone; no finding is rated without a CVSS vector.",
        links: [LINK.cvss, LINK.owaspWstg],
      },
      {
        title: "Executive summary",
        detail:
          "One page for Client leadership: overall risk posture, the material risks stated in business terms, what already holds, and a prioritised remediation roadmap.",
        acceptance:
          "No unexplained jargon, no overstatement, and every risk is tied to a business consequence rather than a raw technical detail.",
        links: [LINK.cvss],
      },
      {
        title: "Remediation retest and attestation",
        detail:
          "After the Client ships fixes, retest every finding and issue a dated retest attestation marking each one fixed, partially fixed, or open, and flag any regression or new issue introduced by a fix.",
        acceptance:
          "Every original finding carries a retest status with fresh evidence and a dated attestation line.",
        links: [LINK.owaspWstg],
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
    tagline: "Trigger → steps → result. Let the workflow do the follow-up.",
    mission:
      "This team builds directly on the AI Automation class. Start with a workflow map — trigger, steps, result — and use AI only where a person would otherwise read, sort, write, or decide. Build two things for Gather: a simple assistant that helps an attendee find the right event in plain language and put it on their calendar, and organizer automations that send the right reminder at the right time. You can wire it no-code in n8n, Make, or Zapier against the app's API, or build it inside the app if you code. Use the free tools and free tiers from the class; no paid plan and no credit card.",
    color: "#047857",
    tint: "#e7f8f1",
    tools: [
      LINK.n8n,
      LINK.make,
      LINK.zapier,
      LINK.aiStudio,
      LINK.workersAi,
      LINK.cron,
      LINK.webhook,
      LINK.ical,
    ],
    faqs: commonFaqs([
      {
        question: "Do I need to code?",
        answer:
          "No. You can build the workflow in n8n, Make, or Zapier and call the app's API. If you are comfortable with code, you can build the same workflow inside the Worker. Pick the path you can finish and explain.",
        links: [LINK.repo, LINK.localSetup],
      },
      {
        question: "How do I test sending without emailing real people?",
        answer:
          "Use `/inbox` for the lab mail catcher and webhook.site for a temporary webhook. Send only to addresses and inboxes you control. Never message real attendees from your test workflow.",
        links: [LINK.inbox, LINK.webhook],
      },
      {
        question: "Which workflow tool should I pick?",
        answer:
          "Zapier is the easiest start. Make is a visual canvas for multi-step logic. n8n gives the most control and can be self-hosted. All three can call an HTTP API; use the one you can debug.",
        links: [LINK.n8n, LINK.make, LINK.zapier],
      },
    ]),
    deliverables: [
      {
        title: "Workflow map (start here)",
        detail:
          "Before touching a tool, map each automation the way the class showed: the trigger, every step in order, the decision points where AI fits, the apps or API calls involved, and the result. One page per workflow, in plain language. This is the document you will use to build, test, and explain the work.",
        acceptance:
          "A non-technical teammate can read the map and say what starts the workflow, what happens next, and what 'done' looks like without asking a question.",
        links: [LINK.n8n, LINK.make, LINK.zapier],
      },
      {
        title: "Ask Gather: find an event in plain language",
        detail:
          "Build a simple chat or search box where an attendee types a normal sentence — \"free design events next week\", \"workshops with seats left this weekend\", \"something in Yaba on Friday evening\". The workflow turns that into filters (date range, category, location, seats left), calls the app's event API or D1, and returns matching events with a one-line reason. Use a free LLM step (Workers AI, Google AI Studio, or a free chatbot API) or simple keyword parsing. Every result must come from the app; the model never invents an event.",
        acceptance:
          "Ten sample sentences return the expected events; an impossible request gets a useful empty state; the flow never returns attendee names, emails, or an event that is not in the database.",
        links: [LINK.workersAi, LINK.aiStudio, LINK.gemini, LINK.chatgpt],
      },
      {
        title: "Add to calendar",
        detail:
          "Add an \"Add to calendar\" step to the event page and to the assistant's results. Generate a downloadable .ics file and a Google Calendar link. If the assistant returns several events, let the attendee choose and put the chosen ones in one .ics. Handle time zones and escape the event text. No paid calendar API.",
        acceptance:
          "The file opens in Apple Calendar and Google Calendar at the correct local time; adding the same event twice does not create a duplicate entry.",
        links: [LINK.ical, LINK.googleCalendar],
      },
      {
        title: "Organizer reminder workflow",
        detail:
          "Let an organizer choose reminders for an event — for example 7 days, 24 hours, and 1 hour before. Store the schedule. Use a schedule trigger in n8n, Make, or Zapier (or Cloudflare Cron if you build in the app) to find due reminders, send each one to the event's registrants through the existing outbox/lab mail catcher or a free webhook, and record that it was sent.",
        acceptance:
          "Each registrant gets exactly one copy of each reminder; running the workflow twice sends nothing twice; a failed send is retried and visible; the organizer can turn reminders off.",
        links: [LINK.n8n, LINK.make, LINK.zapier, LINK.cron],
      },
      {
        title: "Registration confirmation and follow-up",
        detail:
          "When someone registers, send one confirmation with the event details and the calendar link. After the event, optionally send a short thank-you or follow-up. This is the class's lead follow-up pattern: a form submission is the trigger, the message is the result. Use the lab outbox or a free webhook; do not add a paid email provider.",
        acceptance:
          "A registration produces one confirmation with the right details; the same email registered twice does not get a second confirmation; the follow-up only runs when the organizer enables it.",
        links: [LINK.webhook, LINK.inbox],
      },
      {
        title: "Runbook and real-data test",
        detail:
          "Write a one-page runbook: how to start the workflow, where the credentials live, what the free-tier limits are, how to retry a failed run, and how to turn it off. Test with real data from the app (your own test accounts), not only a happy-path mock. Include a three-minute demo script for judging.",
        acceptance:
          "A teammate can run and stop the workflow from the runbook alone; the test covers a normal run, an empty result, a duplicate run, and a forced failure with a visible retry.",
        links: [LINK.n8n, LINK.cron],
      },
    ],
    rules: [
      "Start with the workflow map. Do not start with a tool. If you cannot explain the trigger, steps, and result in plain language, the automation is not ready to build.",
      "Use the free tools and free tiers from the class — n8n, Make, Zapier, Google AI Studio, the free chatbots, Workers AI, and the lab outbox. If it needs a paid plan or a credit card, it is out of scope.",
      "Ship one complete workflow before starting a second. A small automation that runs every time beats five half-built ones.",
      "Never invent an event. Every event the assistant returns must be read from the app's API or D1.",
      "Never expose attendee names, emails, reset codes, or session data to the model, the logs, or a public route.",
      "Every scheduled run must be safe to repeat: claim the work, record what was sent, and make a retry a no-op.",
      "A reminder or confirmation goes to each person at most once. Test the double-run case.",
      "Keep the app's stack and structure. Integrate through its API or a webhook; do not replace the app with another service.",
      "Put credentials in n8n/Make/Zapier credentials or Cloudflare secrets — never in the repo, logs, or screenshots.",
    ],
    judged: [
      "Does the workflow map make sense to someone who was in the class but is not a developer?",
      "Does the assistant find the right event from one plain sentence, without a list of filters?",
      "Does the reminder arrive once, at the right time, with the right event details?",
      "Reliability: a duplicate run, a failed send, and an empty result all behave sensibly.",
      "Privacy: no attendee data leaks through the model, logs, or a public route.",
      "Cost: zero, with the free-tier limits written down.",
      "Demo: can you show the trigger firing and the result landing in under three minutes?",
    ],
  },

  creatives: {
    id: "creatives",
    name: "Creatives",
    tagline: "Describe, direct, ship. Make people stop scrolling.",
    mission:
      "This team builds directly on the AI-Native Creation class. Use the free tools you were shown — Gemini and Nano Banana, ChatGPT and GPT Image, Google Flow/Veo, Kling, Suno, CapCut, Google AI Studio — to make the campaign and event materials. You are the director: describe what you want, judge the draft, and keep directing until it is good. You do not need to draw or edit by hand. Keep one character and one visual language across everything, label realistic AI, and use story over spectacle.",
    color: "#a21caf",
    tint: "#fbeaff",
    tools: [
      LINK.gemini,
      LINK.chatgpt,
      LINK.flow,
      LINK.kling,
      LINK.suno,
      LINK.capcut,
      LINK.aiStudio,
      LINK.canva,
      LINK.mixkit,
      LINK.youtubeAi,
    ],
    faqs: commonFaqs([
      {
        question: "Do I need paid tools?",
        answer:
          "No. Start with the free tiers from the class: Gemini and Nano Banana, ChatGPT and GPT Image, Google Flow/Veo, Kling, Suno, CapCut, and Google AI Studio. If a free limit runs out, use one of the alternatives or ask the organizer.",
        links: [LINK.gemini, LINK.chatgpt, LINK.flow, LINK.capcut],
      },
      {
        question: "Where do I put the finished files?",
        answer:
          "Use the shared drive folder from the organizer. Keep three things together: the final export, the editable source file, and a credits file listing every third-party image, sound, and music track with its licence.",
      },
      {
        question: "Can I use real people or real businesses?",
        answer:
          "A real person's face or voice needs written consent. No celebrities or politicians. A real business needs permission before you use its name, products, or staff. Label realistic AI when you post it.",
        links: [LINK.youtubeAi],
      },
    ]),
    deliverables: [
      {
        title: "Brand kit and one mascot",
        detail:
          "Build on Gather's existing indigo identity: logo lockups, colour palette with hex values, type scale, and a short do/don't sheet. Then create one original Gather mascot or host character with a character sheet — front, side, 3/4, back, and two face close-ups on a plain background — using Nano Banana in Gemini or GPT Image in ChatGPT. The same face must appear in every asset.",
        acceptance:
          "A teammate can make a new asset without asking which font, colour, or logo to use; the character sheet and every campaign image show the same character.",
        links: [LINK.gemini, LINK.chatgpt, LINK.canva],
      },
      {
        title: "Event poster and thumbnail system",
        detail:
          "Three templates — square feed, 9:16 story, and A4 print — plus one filled example for Hackathon Opening Night. Use AI images for the hero visual and set the title, date, venue, and QR code in fixed safe zones. Make a YouTube/TikTok thumbnail version too: one face, three words, big contrast.",
        acceptance:
          "All sizes are exported at screen/print resolution with editable source files; the text is readable at thumbnail size and nothing important is cropped.",
        links: [LINK.gemini, LINK.chatgpt, LINK.canva],
      },
      {
        title: "Launch kit and landing copy",
        detail:
          "A five-post carousel, three story frames, a profile banner, and captions with hashtags. Write three headline options, a subhead, and button microcopy for the landing page. Cover what the hackathon is, the four teams, the schedule, and the call to register. Keep the same character and visual language across the set.",
        acceptance:
          "The set reads as one campaign, fits each platform's crop, includes alt text for every image, and the recommended landing copy fits the existing layout.",
        links: [LINK.canva, LINK.gemini, LINK.chatgpt],
      },
      {
        title: "30–45 second promo",
        detail:
          "Make a phone-first vertical video with the class workflow: script it with a free chatbot, build a character sheet, generate stills in Gemini/Nano Banana, animate the best shots in Google Flow/Veo or Kling, add sound and music, and edit in CapCut. Add captions, a clear end card, and an AI label. Story beats spectacle — do not use stock footage of people high-fiving.",
        acceptance:
          "It is watchable with sound off, the character stays consistent, the end card is legible, and every asset and music track is licensed for use.",
        links: [LINK.flow, LINK.kling, LINK.capcut, LINK.suno],
      },
      {
        title: "One short skit or product ad",
        detail:
          "Use the class's 60-second skit recipe or the real-business ad recipe: pick an idea, write the script, make 8–10 first frames, generate 3–5 takes per shot, add voice and sound, and cut on movement in CapCut. It can promote the hackathon or a real Abuja shop. Keep it short, funny or useful, and honest about what the product does.",
        acceptance:
          "A finished 30–60 second cut exists with a hook in the first three seconds, a clear ending, and no real person's face or voice without written consent.",
        links: [LINK.flow, LINK.kling, LINK.capcut, LINK.suno],
      },
      {
        title: "On-site and follow-up pack",
        detail:
          "Welcome signage, wayfinding, team table signs, a name-badge template, a shot list for the photographer, a consent note for photos, and a thank-you post. Include the AI-label and credit line where it applies.",
        acceptance:
          "Files are print-ready, the shot list is time-boxed, the consent note is plain English, and the credits/licences are listed in one place.",
        links: [LINK.canva],
      },
    ],
    rules: [
      "Use the free tools and free tiers from the class: Gemini/Nano Banana, ChatGPT/GPT Image, Google Flow/Veo, Kling, Suno, CapCut, Google AI Studio. Do not buy a subscription to finish the work.",
      "Work the class loop: Describe, Direct, Ship. Do not accept the first draft; edit one thing at a time instead of re-rolling everything.",
      "Keep one character sheet and reuse the same description in every prompt. Consistency is the skill.",
      "Label realistic AI. No real person's face or voice, no celebrities or politicians, without written consent.",
      "Use original work or assets with a clear licence. Record the source and licence for every third-party image, sound, and music track.",
      "No mass-produced AI slop. A real voice, your own script, and a clear niche are what survive moderation and build an audience.",
      "Design mobile-first. Check every asset at thumbnail size, with sound off, and meet WCAG AA contrast.",
      "Names, spellings, dates, and venues must match the app exactly.",
    ],
    judged: [
      "Story beats spectacle: does the piece make someone feel something or want to show up?",
      "Clarity: a stranger understands the event in three seconds.",
      "Craft: consistent character, camera, sound, edit, and typography.",
      "Channel fit: each asset looks native where it will be posted and works with sound off.",
      "Originality: a distinct point of view, ideally rooted in Abuja or Nigerian culture.",
      "Practicality: files are organised, editable, correctly exported, and ready to publish.",
    ],
  },
}

export const TEAM_ORDER: TeamId[] = ["devs", "security", "automation", "creatives"]
