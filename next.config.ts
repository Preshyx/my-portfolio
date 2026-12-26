import type { NextConfig } from "next"

/**
 * Component slugs that used to also render under /blog/<slug> (a shared MDX
 * pool) and were indexed there. After splitting content into category folders
 * they live only at /components/<slug>, so the legacy /blog URLs are permanently
 * redirected below to avoid 404s.
 *
 * This is a fixed snapshot of the previously-indexed slugs — components added
 * after the split were never on /blog and don't need an entry.
 */
const LEGACY_BLOG_COMPONENT_SLUGS = [
  "apple-hello-effect",
  "brand-assets-menu",
  "chevrons-up-down-icon",
  "code-block-command",
  "consent-manager",
  "copy-button",
  "dot-grid-spotlight",
  "elastic-slider",
  "fluid-gradient-text",
  "github-contributions",
  "github-stars",
  "glow-card-grid",
  "haptic",
  "icon-swap",
  "middle-truncation",
  "mobius-loop-icon",
  "react-wheel-picker",
  "scroll-fade-effect",
  "shimmering-text",
  "slide-to-unlock",
  "spinning-circular-text",
  "testimonial-spotlight",
  "testimonial",
  "testimonials-marquee",
  "text-flip",
  "theme-switcher",
  "theme-toggle-effect",
  "toc-minimap",
  "twemoji",
  "work-experience-component",
] as const

const legacyBlogComponentRedirects = LEGACY_BLOG_COMPONENT_SLUGS.map(
  (slug) => ({
    source: `/blog/${slug}`,
    destination: `/components/${slug}`,
    permanent: true,
  })
)

const acceptsMarkdown = {
  type: "header" as const,
  key: "accept",
  value: "(?<accept>.*text/markdown.*)",
}

const nextConfig: NextConfig = {
  /**
   * Stamped once per build and inlined. Reading the clock at render time would
   * instead report whenever a page was regenerated, which drifts on the ISR
   * routes and disagrees with the fully static ones.
   */
  env: {
    BUILD_TIMESTAMP: new Date().toISOString(),
  },
  reactStrictMode: true,
  typedRoutes: true,
  transpilePackages: ["next-mdx-remote"],
  allowedDevOrigins: ["ncdai.localhost", "ncdai.local"],
  devIndicators: false,
  experimental: {
    // Rewrite barrel imports to deep imports so a single icon doesn't pull the
    // whole package into the module graph. Next already optimizes lucide-react,
    // @tabler/icons-react, date-fns and lodash-es by default; these are the
    // heavy icon packages this app uses that are NOT on that default list.
    optimizePackageImports: [
      "@hugeicons/react",
      "@hugeicons/core-free-icons",
      "@phosphor-icons/react",
      "@remixicon/react",
    ],
    agentUpgrade: "latest",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.chanhdai.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },
    ],
    qualities: [75, 100],
  },
  compiler:
    process.env.NODE_ENV === "production"
      ? {
          removeConsole: {
            exclude: ["error"],
          },
        }
      : undefined,
  async redirects() {
    return [
      {
        source:
          "/:path((?!_next|icons/|projects/|avatar\\.jpg|resume\\.pdf).+)",
        destination: "/",
        permanent: false,
      },
    ]
  },
}

export default nextConfig



