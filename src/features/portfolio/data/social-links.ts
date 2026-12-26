import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  x: {
    title: "𝕏",
    handle: "",
    href: "https://x.com",
    sameAs: false,
  },
  github: {
    title: "GitHub",
    handle: "Preshyx",
    href: "https://github.com/Preshyx",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "precious-johnson-82a733236",
    href: "https://linkedin.com/in/precious-johnson-82a733236",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
)
  .filter(([name]) => name !== "x") // remove this line if you add an X account
  .map(([name, profile]) => ({ name, ...profile }))
