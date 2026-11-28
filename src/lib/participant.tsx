import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import { api } from "./api"
import type { Participant, TeamCounts, TeamId } from "./types"

interface ParticipantContextValue {
  participant: Participant | null
  counts: TeamCounts | null
  loading: boolean
  open: boolean
  requestedTeam: TeamId | null
  openBrief: (team?: TeamId) => void
  setOpen: (open: boolean) => void
  save: (name: string, team: TeamId) => Promise<void>
}

const ParticipantContext = createContext<ParticipantContextValue | null>(null)

export function ParticipantProvider({ children }: { children: ReactNode }) {
  const [participant, setParticipant] = useState<Participant | null>(null)
  const [counts, setCounts] = useState<TeamCounts | null>(null)
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [requestedTeam, setRequestedTeam] = useState<TeamId | null>(null)

  const refreshCounts = useCallback(async () => {
    try {
      const data = await api.teamStats()
      setCounts(data.counts)
    } catch {
      // Team totals are decoration; the brief still works without them.
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    api
      .myParticipant()
      .then((data) => {
        if (!cancelled) setParticipant(data.participant)
      })
      .catch(() => {
        if (!cancelled) setParticipant(null)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    void refreshCounts()

    return () => {
      cancelled = true
    }
  }, [refreshCounts])

  const save = useCallback(
    async (name: string, team: TeamId) => {
      const data = await api.saveParticipant({ name, team })
      setParticipant(data.participant)
      void refreshCounts()
    },
    [refreshCounts],
  )

  const openBrief = useCallback((team?: TeamId) => {
    setRequestedTeam(team ?? null)
    setOpen(true)
  }, [])

  const value = useMemo(
    () => ({
      participant,
      counts,
      loading,
      open,
      requestedTeam,
      openBrief,
      setOpen,
      save,
    }),
    [participant, counts, loading, open, requestedTeam, openBrief, save],
  )

  return (
    <ParticipantContext.Provider value={value}>
      {children}
    </ParticipantContext.Provider>
  )
}

export function useParticipant(): ParticipantContextValue {
  const value = useContext(ParticipantContext)
  if (!value) {
    throw new Error("useParticipant must be used inside ParticipantProvider")
  }
  return value
}
