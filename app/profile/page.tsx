import type { Metadata } from "next"

import { ProfileForm } from "@/components/profile/profile-form"

export const metadata: Metadata = {
  title: "Profil",
  description: "Gérez vos informations personnelles.",
}

export default function ProfilePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Mon profil</h1>
        <p className="text-sm text-muted-foreground">
          Renseignez vos informations personnelles et voyez le rendu en direct.
        </p>
      </div>
      <ProfileForm />
    </div>
  )
}
