import Link from "next/link"

import { SearchMenu } from "@/components/search-menu"

import { SOCIAL } from "@/features/portfolio/data/social-links"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-(--header-height) max-w-screen bg-background px-2 pt-1">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-full items-center gap-4 border-x border-x-line px-4 md:max-w-3xl">
        <Link href="/" className="font-mono text-lg font-semibold">
          PJ.
        </Link>
        <div className="flex-1" />
        <SearchMenu />
        <a className="text-sm" href={SOCIAL.github.href} target="_blank" rel="noopener">
          GitHub
        </a>
        <ThemeToggle />
      </div>
    </header>
  )
}
