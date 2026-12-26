import { Briefcase08Icon, CodeXmlIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "independent",
    companyName: "Independent Projects",
    companyIcon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
    isCurrentEmployer: true,
    positions: [
      {
        id: "1",
        title: "DevOps / Platform / SRE Engineer (Self-directed)",
        employmentPeriod: {
          start: "08.2022",
        },
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Built BizOps Platform, a business operations backend with FastAPI, PostgreSQL and REST APIs.
- Designed Levi / Project T4, a modular market intelligence and trading research platform.
- Work across Linux, WSL, Git, GitHub and Docker.`,
        skills: ["AWS", "Linux", "Docker", "GitHub Actions", "Python", "FastAPI", "PostgreSQL"],
        isExpanded: true,
      },
    ],
  },
  {
    id: "skillme",
    companyName: "Skillme",
    companyIcon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
    positions: [
      {
        id: "1",
        title: "DevOps / CI-CD Intern",
        employmentPeriod: {
          start: "2026",
          end: "2026",
        },
        icon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
        description: `- Completed structured DevOps and CI/CD training covering software delivery workflows.
- Worked through source control, pipeline stages, repeatable builds, releases and automation.
- Applied this to independent projects using Git, containers and application configuration.`,
        skills: ["CI/CD", "DevOps", "Git", "Automation"],
        isExpanded: true,
      },
    ],
  },
]
