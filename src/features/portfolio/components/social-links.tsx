import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons"
import { Panel, PanelContent } from "@/features/portfolio/components/panel"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"

const card =
  "flex items-center gap-3 border border-line px-3 py-2 hover:bg-muted"

export function SocialLinks() {
  return (
    <Panel>
      <h2 className="sr-only">Social links</h2>
      <PanelContent className="space-y-3">
        <ul className="grid gap-2 sm:grid-cols-3">
          {SOCIAL_LINKS.map((item) => (
            <li key={item.name}>
              <a className={card} href={item.href} target="_blank" rel="noopener">
                <span className="[&_svg]:size-5">{SOCIAL_ICONS[item.name]}</span>
                <span className="font-medium">{item.title}</span>
                <span className="ml-auto text-muted-foreground">↗</span>
              </a>
            </li>
          ))}
          <li>
            <a className={card} href="https://wa.me/2348022138267" target="_blank" rel="noopener">
              <span className="size-3 rounded-full bg-green-500" />
              <span className="font-medium">WhatsApp</span>
              <span className="ml-auto text-muted-foreground">↗</span>
            </a>
          </li>
        </ul>
        <div className="flex flex-wrap gap-2">
          <a className="bg-foreground px-4 py-2 text-sm font-medium text-background" href="/resume.pdf" download>
            Download Résumé ↓
          </a>
          <a className="border border-line px-4 py-2 text-sm font-medium" href="mailto:preciousj252@gmail.com">
            Contact me ↗
          </a>
        </div>
      </PanelContent>
    </Panel>
  )
}
