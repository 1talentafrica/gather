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

  it("gives every deliverable an acceptance check and a tool link", () => {
    for (const team of TEAM_ORDER) {
      for (const item of HACKATHON_BRIEFS[team].deliverables) {
        expect(item.title.length).toBeGreaterThan(0)
        expect(item.detail.length).toBeGreaterThan(20)
        expect(item.acceptance.length).toBeGreaterThan(20)
        expect(item.links?.length ?? 0).toBeGreaterThan(0)
        for (const link of item.links ?? []) {
          expect(link.label.length).toBeGreaterThan(0)
          expect(link.href).toMatch(/^https:\/\//)
        }
      }
    }
  })

  it("gives every brief a tools list and the shared FAQ entries", () => {
    for (const team of TEAM_ORDER) {
      const brief = HACKATHON_BRIEFS[team]
      expect(brief.tools.length).toBeGreaterThanOrEqual(3)
      expect(brief.faqs.length).toBeGreaterThanOrEqual(4)

      for (const tool of brief.tools) {
        expect(tool.label.length).toBeGreaterThan(0)
        expect(tool.href).toMatch(/^https:\/\//)
      }

      const questions = brief.faqs.map((faq) => faq.question.toLowerCase())
      expect(questions.some((question) => question.includes("repo"))).toBe(true)
      expect(questions.some((question) => question.includes("inbox"))).toBe(true)
      expect(
        questions.some((question) => question.includes("before i start")),
      ).toBe(true)

      const allFaqText = brief.faqs
        .map((faq) => `${faq.question} ${faq.answer}`)
        .join(" ")
      expect(allFaqText).toContain("OpenCode")

      for (const faq of brief.faqs) {
        expect(faq.question.length).toBeGreaterThan(0)
        expect(faq.answer.length).toBeGreaterThan(20)
        for (const link of faq.links ?? []) {
          expect(link.href).toMatch(/^https:\/\//)
        }
      }
    }
  })
})
