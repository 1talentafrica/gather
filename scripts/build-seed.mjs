/**
 * Generates migrations/0002_seed.sql and data/seed-credentials.json.
 *
 * Run with: npm run db:seed:build
 *
 * The SQL is idempotent: every insert uses INSERT OR IGNORE, so applying it
 * twice (or to a database that already has real users) is safe.
 */
import { writeFileSync, mkdirSync } from "node:fs"
import { randomBytes, webcrypto } from "node:crypto"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const migrations = resolve(root, "migrations")
const dataDir = resolve(root, "data")
const seedPath = resolve(migrations, "0002_seed.sql")
const credentialsPath = resolve(dataDir, "seed-credentials.json")

const ITERATIONS = 25_000
const encoder = new TextEncoder()

function hex(bytes) {
  return Array.from(new Uint8Array(bytes), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("")
}

async function hashPassword(password) {
  const salt = webcrypto.getRandomValues(new Uint8Array(16))
  const key = await webcrypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  )
  const bits = await webcrypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" },
    key,
    256,
  )
  return `pbkdf2$${ITERATIONS}$${hex(salt)}$${hex(bits)}`
}

async function hashToken(token) {
  const digest = await webcrypto.subtle.digest(
    "SHA-256",
    encoder.encode(token),
  )
  return hex(digest)
}

function sql(value) {
  if (value === null || value === undefined) return "NULL"
  return `'${String(value).replaceAll("'", "''")}'`
}

function dateExpression(daysFromToday, hour, minute) {
  const dayModifier =
    daysFromToday >= 0 ? `+${daysFromToday} days` : `${daysFromToday} days`
  return `strftime('%Y-%m-%dT%H:%M:%fZ','now','start of day','${dayModifier}','+${hour} hours','+${minute} minutes')`
}

mkdirSync(migrations, { recursive: true })
mkdirSync(dataDir, { recursive: true })

// --- Demo credentials -------------------------------------------------------
// Hackathon pen-test build: the demo account intentionally uses a known
// password and is shown on the login page so the security team can get in.
// Replace this with a generated password before using real data.
const demoCredentials = {
  email: "organizer@gather.local",
  password: "organizer",
}
writeFileSync(credentialsPath, `${JSON.stringify(demoCredentials, null, 2)}\n`)

// --- Organizers -------------------------------------------------------------
const organizers = [
  { id: 1, name: "Ada Nwosu", email: "ada@gather.local", password: randomBytes(18).toString("base64url") },
  { id: 2, name: "Tunde Balogun", email: "tunde@gather.local", password: randomBytes(18).toString("base64url") },
  { id: 3, name: "Zainab Musa", email: "zainab@gather.local", password: randomBytes(18).toString("base64url") },
  { id: 4, name: "Chidi Eze", email: "chidi@gather.local", password: randomBytes(18).toString("base64url") },
  { id: 5, name: "Demo Organizer", email: demoCredentials.email, password: demoCredentials.password },
]

// --- People -----------------------------------------------------------------
const firstNames = [
  "Maya", "Tom", "Priya", "Jordan", "Amara", "Liam", "Noor", "Kwame",
  "Sofia", "Ethan", "Aisha", "Diego", "Hana", "Omar", "Grace", "Felix",
  "Leila", "Noah", "Fatima", "Ravi", "Zoe", "Ibrahim", "Elena", "Samuel",
]
const lastNames = [
  "Chen", "Alvarez", "Nair", "Okafor", "Hassan", "Mensah", "Rahman", "Lee",
  "Kim", "Bello", "Garcia", "Patel", "Williams", "Adeyemi", "Novak", "Smith",
  "Abdi", "Rossi", "Osei", "Khan",
]

const people = Array.from({ length: 120 }, (_, index) => {
  const first = firstNames[index % firstNames.length]
  const last = lastNames[Math.floor(index / firstNames.length) % lastNames.length]
  return {
    name: `${first} ${last}`,
    email: `${first}.${last}.${index}@example.com`.toLowerCase(),
  }
})

// --- Events -----------------------------------------------------------------
const events = [
  {
    id: 1,
    organizer: 5,
    title: "AI-Native Engineering Panel",
    category: "Technology",
    location: "Innovation Hub, 8 Silicon Way",
    capacity: 80,
    fill: 0.86,
    day: 6,
    hour: 17,
    minute: 30,
    description:
      "Four engineers who build with AI every day talk about what actually changed: review habits, testing, prompt debt, and the parts of the job that still need a human. Expect short talks, honest war stories, and a long Q&A.",
  },
  {
    id: 2,
    organizer: 5,
    title: "Design Systems Meetup",
    category: "Design",
    location: "The Foundry, 12 Bridge Street",
    capacity: 40,
    fill: 0.82,
    day: 4,
    hour: 18,
    minute: 0,
    description:
      "An evening of short talks on design tokens, component libraries, and keeping a product visually consistent as it grows. Drinks and snacks included, and there is time afterwards to swap component horror stories.",
  },
  {
    id: 3,
    organizer: 2,
    title: "Intro to TypeScript Workshop",
    category: "Workshop",
    location: "Community Hub, Room 2",
    capacity: 25,
    fill: 0.92,
    day: 11,
    hour: 10,
    minute: 0,
    description:
      "A hands-on session covering types, generics, and practical patterns you can use the next day at work. Bring a laptop with Node installed. We finish with a small exercise that turns a JavaScript file into something the compiler can defend.",
  },
  {
    id: 4,
    organizer: 4,
    title: "Founders Coffee Morning",
    category: "Startup",
    location: "Cafe Nord, 4 Market Lane",
    capacity: 12,
    fill: 1,
    day: 19,
    hour: 9,
    minute: 0,
    description:
      "Informal coffee and conversation for early-stage founders. No pitches, no slides — just useful people and good coffee. Seats are deliberately limited so the conversation stays useful.",
  },
  {
    id: 5,
    organizer: 5,
    title: "Cloudflare Workers Deep Dive",
    category: "Workshop",
    location: "Online (link sent after registration)",
    capacity: 100,
    fill: 0.64,
    day: 9,
    hour: 14,
    minute: 0,
    description:
      "A practical tour of Workers, D1, and the free tier: routing, bindings, migrations, cron triggers, and the limits you should design around. We deploy a small API together and talk about when a Worker is the wrong tool.",
  },
  {
    id: 6,
    organizer: 3,
    title: "Product Design Critique Night",
    category: "Design",
    location: "Studio Nine, 21 Palm Avenue",
    capacity: 30,
    fill: 0.73,
    day: 13,
    hour: 18,
    minute: 30,
    description:
      "Bring one screen you are stuck on. We will look at it together, kindly and specifically. Designers from product, brand, and research backgrounds give feedback on hierarchy, flow, and the copy that holds it together.",
  },
  {
    id: 7,
    organizer: 5,
    title: "Cybersecurity Capture the Flag",
    category: "Community",
    location: "Cyber Lab, Block C",
    capacity: 50,
    fill: 0.78,
    day: 16,
    hour: 11,
    minute: 0,
    description:
      "A beginner-friendly, team-based capture-the-flag. Expect web, crypto, and forensics challenges, with mentors on hand for the first hour. Bring a laptop and a healthy respect for input validation.",
  },
  {
    id: 8,
    organizer: 5,
    title: "Hackathon Opening Night",
    category: "Community",
    location: "Grand Hall, 1 Unity Road",
    capacity: 150,
    fill: 0.54,
    day: 21,
    hour: 18,
    minute: 0,
    description:
      "The kickoff: meet the four teams, hear the briefs, find your people, and get the ground rules. There will be food, a short demo of the app, and time to form teams before the work begins.",
  },
  {
    id: 9,
    organizer: 2,
    title: "Automation with No-Code Tools",
    category: "Workshop",
    location: "Makerspace, 5 Workshop Lane",
    capacity: 35,
    fill: 0.69,
    day: 8,
    hour: 16,
    minute: 0,
    description:
      "Build three useful automations without writing a backend: a form-to-spreadsheet flow, a scheduled reminder, and an alert when a page goes down. Everything used in the session has a free tier.",
  },
  {
    id: 10,
    organizer: 3,
    title: "Creative Portfolio Review",
    category: "Career",
    location: "Gallery 12, 7 Arts Street",
    capacity: 24,
    fill: 1,
    day: 15,
    hour: 17,
    minute: 0,
    description:
      "Twenty minutes with a working designer or art director, looking at your portfolio as a whole rather than one piece. Bring a laptop or prints. We will talk about the story, the order, and what to cut.",
  },
  {
    id: 11,
    organizer: 4,
    title: "Startup Pitch Practice",
    category: "Startup",
    location: "Accelerator Loft, 3 Founders Way",
    capacity: 20,
    fill: 0.85,
    day: 24,
    hour: 10,
    minute: 0,
    description:
      "A supportive room to practise a three-minute pitch and get honest feedback on clarity, traction, and the ask. No investors in the room, no recording, no pressure to be polished.",
  },
  {
    id: 12,
    organizer: 5,
    title: "Open Source Contribution Day",
    category: "Technology",
    location: "Library Lab, 2 Scholar Road",
    capacity: 60,
    fill: 0.58,
    day: 27,
    hour: 9,
    minute: 30,
    description:
      "Pick a project, find a labelled issue, and ship a small change with a maintainer nearby. We start with a short guide to reading an unfamiliar codebase and opening a pull request that gets reviewed.",
  },
  {
    id: 13,
    organizer: 3,
    title: "Data Storytelling with Charts",
    category: "Design",
    location: "Media Studio, 18 Broadcast Close",
    capacity: 28,
    fill: 0.71,
    day: 31,
    hour: 15,
    minute: 0,
    description:
      "The same numbers can tell very different stories. We compare chart choices, axis tricks, colour, and annotation, then rebuild one chart three ways and argue about which one is honest.",
  },
  {
    id: 14,
    organizer: 5,
    title: "Community Game Night",
    category: "Social",
    location: "Rooftop, 9 Skyline Terrace",
    capacity: 45,
    fill: 0.62,
    day: 33,
    hour: 19,
    minute: 0,
    description:
      "Board games, card games, and a very serious tournament that is not serious at all. Come alone or bring a group. Snacks provided; the rooftop gets cold after dark, so bring a layer.",
  },
  {
    id: 15,
    organizer: 5,
    title: "Web Performance Clinic",
    category: "Workshop",
    location: "Community Hub, Room 2",
    capacity: 30,
    fill: 0.9,
    day: -12,
    hour: 15,
    minute: 0,
    description:
      "Bring a slow page and leave with a plan. We looked at Core Web Vitals, images, fonts, and the JavaScript that quietly costs the most. This session has already taken place.",
  },
  {
    id: 16,
    organizer: 4,
    title: "Women in Tech Breakfast",
    category: "Community",
    location: "Garden Cafe, 6 Bloom Street",
    capacity: 25,
    fill: 0.84,
    day: -25,
    hour: 8,
    minute: 30,
    description:
      "A relaxed breakfast for women working in and around technology. Short introductions, one useful conversation prompt, and no expectation to present anything. This session has already taken place.",
  },
  {
    id: 17,
    organizer: 5,
    title: "Hackathon Retro & Demo Day",
    category: "Community",
    location: "Grand Hall, 1 Unity Road",
    capacity: 60,
    fill: 0.72,
    day: -40,
    hour: 16,
    minute: 0,
    description:
      "The last cohort showed what they built, what broke, and what they would do differently. A useful watch before the next hackathon. This session has already taken place.",
  },
]

const lines = []
lines.push("-- Generated by scripts/build-seed.mjs. Do not edit by hand.")
lines.push("-- Idempotent: safe to apply more than once.")
lines.push("")

for (const organizer of organizers) {
  lines.push(
    `INSERT OR IGNORE INTO organizers (id, name, email, password_hash) VALUES (${organizer.id}, ${sql(organizer.name)}, ${sql(organizer.email)}, ${sql(await hashPassword(organizer.password))});`,
  )
}
lines.push("")

for (const event of events) {
  lines.push(
    `INSERT OR IGNORE INTO events (id, organizer_id, title, description, date, location, category, capacity) VALUES (${event.id}, ${event.organizer}, ${sql(event.title)}, ${sql(event.description)}, ${dateExpression(event.day, event.hour, event.minute)}, ${sql(event.location)}, ${sql(event.category)}, ${event.capacity});`,
  )
}
lines.push("")

let registrationCount = 0
for (const event of events) {
  const wanted = Math.min(
    event.capacity,
    Math.round(event.capacity * event.fill),
  )
  for (let index = 0; index < wanted; index += 1) {
    const person = people[(event.id * 13 + index * 7) % people.length]
    // The capacity trigger runs before the unique-email check, so a plain
    // INSERT OR IGNORE still aborts on an already-full event. Guard the insert
    // with the same capacity condition to keep this seed idempotent.
    lines.push(
      `INSERT OR IGNORE INTO registrations (event_id, name, email)\nSELECT ${event.id}, ${sql(person.name)}, ${sql(person.email)}\nWHERE (SELECT COUNT(*) FROM registrations WHERE event_id = ${event.id}) < (SELECT capacity FROM events WHERE id = ${event.id});`,
    )
    registrationCount += 1
  }
}
lines.push("")

const teams = ["devs", "security", "automation", "creatives"]
for (let index = 0; index < 24; index += 1) {
  const person = people[index]
  const team = teams[index % teams.length]
  const tokenHash = await hashToken(randomBytes(32).toString("hex"))
  lines.push(
    `INSERT OR IGNORE INTO participants (id, name, team, token_hash) VALUES (${index + 1}, ${sql(person.name)}, ${sql(team)}, ${sql(tokenHash)});`,
  )
}
lines.push("")

writeFileSync(seedPath, `${lines.join("\n")}\n`)

console.log(`Wrote ${seedPath}`)
console.log(
  `Seed: ${organizers.length} organizers, ${events.length} events, ${registrationCount} registrations, 24 participants.`,
)
console.log(`Demo credentials: ${credentialsPath}`)
