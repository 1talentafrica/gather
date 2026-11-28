/**
 * Shapes shared by the Worker and the React app.
 * Declared once so the client and server cannot drift apart.
 */

export const TEAM_IDS = ["devs", "security", "automation", "creatives"] as const

export type TeamId = (typeof TEAM_IDS)[number]

export const EVENT_CATEGORIES = [
  "Technology",
  "Design",
  "Workshop",
  "Community",
  "Startup",
  "Career",
  "Social",
] as const

export type EventCategory = (typeof EVENT_CATEGORIES)[number]

export interface Event {
  id: number
  organizer_id: number
  title: string
  description: string
  date: string
  location: string
  category: string
  capacity: number
  created_at: string
  registered: number
  seatsRemaining: number
  isPast: boolean
}

export interface Attendee {
  id: number
  event_id: number
  name: string
  email: string
  created_at: string
}

export interface Organizer {
  id: number
  name: string
  email: string
}

export interface EventInput {
  title: string
  description: string
  date: string
  location: string
  category: string
  capacity: number
}

export interface SignupInput {
  name: string
  email: string
  password: string
}

export interface Participant {
  id: number
  name: string
  team: TeamId
  created_at: string
}

export interface TeamCounts {
  total: number
  teams: Record<TeamId, number>
}

export interface FieldErrors {
  [field: string]: string
}

export interface HackathonBrief {
  id: TeamId
  name: string
  tagline: string
  mission: string
  color: string
  tint: string
  deliverables: Array<{
    title: string
    detail: string
    acceptance: string
  }>
  rules: string[]
  judged: string[]
}
