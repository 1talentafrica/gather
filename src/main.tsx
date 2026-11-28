import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import App from "./App"
import { ParticipantProvider } from "./lib/participant"
import { SessionProvider } from "./lib/session"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SessionProvider>
      <ParticipantProvider>
        <App />
      </ParticipantProvider>
    </SessionProvider>
  </StrictMode>,
)
