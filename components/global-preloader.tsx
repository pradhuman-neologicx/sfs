import React from "react"

export default function GlobalPreloader({ children }: { children: React.ReactNode }) {
  // The homepage must be visible immediately. A full-screen preloader delays
  // meaningful paint and makes unrelated API requests part of the critical path.
  return children
}
