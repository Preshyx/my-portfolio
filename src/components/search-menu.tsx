"use client"

import { useEffect, useState } from "react"

const LINKS = [
  ["About", "#hello"],
  ["Stack", "#stack"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["GitHub", "https://github.com/Preshyx"],
  ["LinkedIn", "https://linkedin.com/in/precious-johnson-82a733236"],
  ["Download Résumé", "/resume.pdf"],
  ["Email me", "mailto:preciousj252@gmail.com"],
] as const

export function SearchMenu() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const results = LINKS.filter(([label]) =>
    label.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <>
      <button
        type="button"
        className="border border-line px-2 py-1 font-mono text-xs text-muted-foreground"
        onClick={() => setOpen(true)}
      >
        Search Ctrl K
      </button>
      {open && (
        <div
          className="fixed inset-0 z-100 flex h-dvh items-start justify-center bg-black/50 p-4 pt-24"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Command menu"
            className="w-full max-w-md border border-line bg-background shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to search..."
              className="w-full border-b border-line bg-transparent px-4 py-3 outline-none"
            />
            <ul className="p-2">
              {results.map(([label, href]) => (
                <li key={label}>
                  <a className="block px-2 py-2 hover:bg-muted" href={href} onClick={() => setOpen(false)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  )
}
