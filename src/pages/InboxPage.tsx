import { Copy, Inbox, Loader2, Mail, RefreshCw } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { api, ApiError } from "@/lib/api"
import { formatShortDate } from "@/lib/format"
import type { LabMessage } from "@/lib/types"

const STORAGE_KEY = "gather_lab_mailbox"

interface StoredMailbox {
  address: string
  key: string
}

function loadStored(): StoredMailbox | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as StoredMailbox) : null
  } catch {
    return null
  }
}

/**
 * Disposable inboxes for the hackathon lab. Gather has no real email
 * provider here, so mail to @inbox.gather.lab addresses shows up on this page.
 */
export function InboxPage() {
  const [mailbox, setMailbox] = useState<StoredMailbox | null>(loadStored)
  const [messages, setMessages] = useState<LabMessage[] | null>(null)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  const refresh = useCallback(async (box: StoredMailbox) => {
    setBusy(true)
    setError("")
    try {
      const data = await api.mailbox(box.key)
      setMessages(data.messages)
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 404) {
        localStorage.removeItem(STORAGE_KEY)
        setMailbox(null)
        setMessages(null)
      } else {
        setError(
          cause instanceof ApiError ? cause.message : "Couldn't load the inbox.",
        )
      }
    } finally {
      setBusy(false)
    }
  }, [])

  useEffect(() => {
    if (!mailbox) return
    void refresh(mailbox)
    const timer = window.setInterval(() => void refresh(mailbox), 5000)
    return () => window.clearInterval(timer)
  }, [mailbox, refresh])

  async function create() {
    setBusy(true)
    setError("")
    try {
      const box = await api.createMailbox()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(box))
      setMailbox(box)
    } catch (cause) {
      setError(
        cause instanceof ApiError ? cause.message : "Couldn't create a mailbox.",
      )
    } finally {
      setBusy(false)
    }
  }

  async function copyAddress() {
    if (!mailbox) return
    await navigator.clipboard?.writeText(mailbox.address)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Lab mail
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Disposable inbox
          </h1>
          <p className="mt-1 max-w-lg text-sm text-muted-foreground">
            This lab build has no real email. Anything Gather sends to an
            address on <code className="text-xs">inbox.gather.lab</code> appears
            here. The inbox itself is lab infrastructure and out of scope.
          </p>
        </div>
        <Badge variant="warning" className="shrink-0">
          Lab only
        </Badge>
      </div>

      {error && (
        <Alert variant="destructive" className="mt-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!mailbox ? (
        <Card className="mt-6">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <Mail className="h-8 w-8 text-muted-foreground" />
            <p className="mt-4 text-sm font-medium">No inbox yet</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Create one and use the address to sign up or reset a password.
            </p>
            <Button className="mt-5" onClick={() => void create()} disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              Create inbox
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="mt-6 flex flex-col gap-2 rounded-xl border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Your address</p>
              <p className="truncate font-mono text-sm font-medium">
                {mailbox.address}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button variant="outline" size="sm" onClick={() => void copyAddress()}>
                <Copy className="h-3.5 w-3.5" />
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void refresh(mailbox)}
                disabled={busy}
              >
                <RefreshCw className={busy ? "h-3.5 w-3.5 animate-spin" : "h-3.5 w-3.5"} />
                Refresh
              </Button>
            </div>
          </div>

          <div className="mt-4">
            {messages === null ? (
              <div className="flex justify-center py-10 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center rounded-xl border border-dashed py-12 text-center">
                <Inbox className="h-6 w-6 text-muted-foreground" />
                <p className="mt-3 text-sm font-medium">Nothing here yet</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Checks for new mail every few seconds.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {messages.map((message) => (
                  <li key={message.id}>
                    <Card>
                      <CardContent className="pt-5">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="text-sm font-medium">{message.subject}</p>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {formatShortDate(message.created_at)}
                          </span>
                        </div>
                        <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground">
                          {message.body}
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  )
}
