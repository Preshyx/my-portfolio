import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Precious",
  lastName: "Johnson",
  displayName: "Precious Johnson",
  username: "Preshyx",
  gender: "male", // CHECK: change if needed
  pronouns: "he/him", // CHECK: change if needed
  bio: "Building and automating reliable software delivery.",
  taglines: [
    "DevOps Engineer.",
    "Platform Engineer.",
    "Site Reliability Engineer.",
    "I build reliable systems.",
    "Automation and reliability.",
  ],
  address: "Lagos, Nigeria",
  phoneNumberB64: "KzIzNDgwMjIxMzgyNjc=",
  emailB64: "cHJlY2lvdXNqMjUyQGdtYWlsLmNvbQ==",
  website: "https://preciousjohnson.is-a.dev",
  jobTitle: "DevOps / Platform / SRE Engineer",
  jobs: [
    {
      title: "DevOps / Platform / SRE Engineer",
      company: "Independent Projects",
      website: "https://github.com/Preshyx",
      experienceId: "independent",
    },
  ],
  about: `- DevOps, Platform and Site Reliability Engineer with 4+ years of hands-on engineering through independent projects (2022 – present).
- AWS: compute, storage, networking, IAM and deployment.
- Built BizOps Platform, a business operations backend using Python, FastAPI and PostgreSQL.
- Building Levi / Project T4, a modular market intelligence and trading research platform.
- Completed a DevOps and CI/CD internship at Skillme (2026).
`,
  avatar: "/avatar.jpg",
  avatarOutline: "/avatar.jpg",
  avatarMonochrome: "/avatar.jpg",
  ogImage: "/avatar.jpg",
  ogVideo: "",
  namePronunciationUrl: "",
  timeZone: "Africa/Lagos",
  keywords: ["Precious Johnson", "Preshyx", "DevOps Engineer", "Cloud Engineer"],
  dateCreated: "2026-12-26",
}
