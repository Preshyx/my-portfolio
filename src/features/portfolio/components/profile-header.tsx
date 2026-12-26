import { USER } from "@/features/portfolio/data/user"

import { ProfileTaglines } from "./profile-taglines"

export function ProfileHeader() {
  return (
    <div className="screen-line-bottom flex items-end gap-4 border-x border-x-line p-4">
      <img
        className="size-28 shrink-0 rounded-full object-cover sm:size-36"
        src={USER.avatar}
        alt={USER.displayName}
      />
      <div className="min-w-0 flex-1">
        <h1 className="text-3xl/none font-medium tracking-tight">
          {USER.displayName}
        </h1>
        <ProfileTaglines className="h-12.5 py-1 sm:h-9">
          {USER.taglines}
        </ProfileTaglines>
      </div>
    </div>
  )
}
