import { describe, expect, it } from "vitest"

import { HACKATHON_BRIEFS, TEAM_ORDER } from "./briefs"

describe("hackathon briefs", () => {
  it("has one complete brief for every team", () => {
    expect(TEAM_ORDER).toHaveLength(4)
    for (const team of TEAM_ORDER) {
      const brief = HACKATHON_BRIEFS[team]
      expect(brief.id).toBe(team)
      expect(brief.name.length).toBeGreaterThan(0)
      expect(brief.mission.length).toBeGreaterThan(80)
      expect(brief.deliverables.length).toBeGreaterThanOrEqual(6)
      expect(brief.rules.length).toBeGreaterThanOrEqual(4)
      expect(brief.judged.length).toBeGreaterThanOrEqual(4)
      expect(brief.color).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it("gives every deliverable an acceptance check", () => {
    for (const team of TEAM_ORDER) {
      for (const item of HACKATHON_BRIEFS[team].deliverables) {
        expect(item.title.length).toBeGreaterThan(0)
        expect(item.detail.length).toBeGreaterThan(20)
        expect(item.acceptance.length).toBeGreaterThan(20)
      }
    }
  })
})
