import { CodeXmlIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "bizops",
    title: "BizOps Platform",
    period: { start: "10.2023" },
    link: "https://github.com/Preshyx/bizops-platform",
    skills: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Docker"],
    description: `A business operations backend with modular REST APIs.
- Customer create, list, retrieve and update endpoints
- PostgreSQL integration with SQLAlchemy
- Database health check endpoint`,
    icon: <HugeiconsIcon icon={CodeXmlIcon} />,
  },
  {
    id: "levi",
    title: "Levi / Project T4",
    period: { start: "10.2023" },
    link: "https://github.com/Preshyx/Levi-Ai-case-Study",
    skills: ["Python", "PostgreSQL", "SQLite", "React Native", "TypeScript"],
    description: `A market intelligence and trading research platform.
- Market data collection and validation
- Technical indicators and strategy research
- Risk-aware system design
- Mobile charting prototype`,
    icon: <HugeiconsIcon icon={CodeXmlIcon} />,
  },
  {
    id: "cloud-inventory",
    title: "Cloud Inventory Management",
    period: { start: "2023" },
    // CHECK: real start date
    link: "https://github.com/Preshyx/cloud-inventory-system",
    skills: ["React", "FastAPI", "PostgreSQL", "Docker"],
    description: `A full-stack inventory platform with a React frontend, FastAPI backend and cloud deployment roadmap.`,
    icon: <HugeiconsIcon icon={CodeXmlIcon} />,
  },
  {
    id: "uptimewatch",
    title: "UptimeWatch",
    period: { start: "2023" },
    // CHECK: real start date
    link: "https://github.com/Preshyx/UptimeWatch",
    skills: ["Python", "Monitoring", "Automation"],
    description: `A service monitoring project focused on uptime visibility and operational awareness.`,
    icon: <HugeiconsIcon icon={CodeXmlIcon} />,
  },
]
