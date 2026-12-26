import { USER } from "@/features/portfolio/data/user"

export function SiteFooterCad() {
  return (
    <footer className="px-2 pb-8">
      <div className="screen-line-top mx-auto flex flex-wrap justify-between gap-2 border-x border-x-line px-4 py-6 text-sm text-muted-foreground md:max-w-3xl">
        <span>© {USER.displayName}</span>
        <a className="link-underline" href="https://chanhdai.com" target="_blank" rel="noopener">
          Based on chanhdai.com
        </a>
      </div>
    </footer>
  )
}
