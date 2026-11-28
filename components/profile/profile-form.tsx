"use client"

import { RotateCcwIcon } from "lucide-react"
import Link from "next/link"
import { useEffect, useId, useState, useSyncExternalStore } from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import type { Profile } from "@/lib/profile"
import {
  getProfileServerSnapshot,
  getProfileSnapshot,
  resetProfile,
  subscribeProfile,
  updateProfile,
} from "@/lib/profile-storage"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function readString(value: unknown): string {
  if (typeof value === "string") {
    return value
  }
  if (typeof value === "number") {
    return String(value)
  }
  return ""
}

export function ProfileForm() {
  const profile = useSyncExternalStore(
    subscribeProfile,
    getProfileSnapshot,
    getProfileServerSnapshot
  )
  const id = useId()
  const [syncState, setSyncState] = useState<"loading" | "ready" | "error">(
    "loading"
  )

  function fieldId(name: string) {
    return `${id}-${name}`
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadMe() {
      try {
        const response = await fetch("/api/me", {
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const payload: unknown = await response.json()
        if (!isRecord(payload)) {
          throw new Error("Invalid response")
        }

        const userId = readString(payload.id ?? payload.ID)
        const username = readString(payload.username ?? payload.Username)
        const email = readString(payload.email ?? payload.Email)
        const current = getProfileSnapshot()

        updateProfile({
          userId,
          username: username || current.username,
          email: email || current.email,
        })
        setSyncState("ready")
      } catch {
        if (!controller.signal.aborted) {
          setSyncState("error")
        }
      }
    }

    void loadMe()
    return () => controller.abort()
  }, [])

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        <CardHeader>
          <CardTitle>Informations personnelles</CardTitle>
          <CardDescription>
            Vos modifications sont enregistrées automatiquement dans ce
            navigateur.
          </CardDescription>
          <p className="text-xs text-muted-foreground">
            {syncState === "loading"
              ? "Récupération du compte depuis /api/me…"
              : syncState === "ready"
                ? "Identifiant et email récupérés depuis /api/me."
                : "/api/me indisponible : aucune donnée récupérée."}
          </p>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend variant="label">Votre profil</FieldLegend>
            <FieldDescription>
              Ces informations sont affichées sur votre profil.
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor={fieldId("name")}>Nom affiché</FieldLabel>
                <Input
                  id={fieldId("name")}
                  value={profile.name}
                  onChange={(event) =>
                    updateProfile({ name: event.target.value })
                  }
                  autoComplete="name"
                  placeholder="Votre nom"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={fieldId("username")}>
                  Identifiant
                </FieldLabel>
                <Input
                  id={fieldId("username")}
                  value={profile.username}
                  onChange={(event) =>
                    updateProfile({ username: event.target.value })
                  }
                  autoComplete="username"
                  placeholder="votre-identifiant"
                  readOnly={Boolean(profile.userId)}
                />
                <FieldDescription>
                  {profile.userId
                    ? "Issu de votre compte, non modifiable ici."
                    : "Affiché avec @ devant votre nom."}
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor={fieldId("email")}>Email</FieldLabel>
                <Input
                  id={fieldId("email")}
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    updateProfile({ email: event.target.value })
                  }
                  autoComplete="email"
                  placeholder="vous@exemple.com"
                  readOnly={Boolean(profile.userId)}
                />
              </Field>
              <FieldSeparator />
              <Field>
                <FieldLabel htmlFor={fieldId("role")}>Rôle</FieldLabel>
                <Input
                  id={fieldId("role")}
                  value={profile.role}
                  onChange={(event) =>
                    updateProfile({ role: event.target.value })
                  }
                  placeholder="Votre rôle"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={fieldId("location")}>Localisation</FieldLabel>
                <Input
                  id={fieldId("location")}
                  value={profile.location}
                  onChange={(event) =>
                    updateProfile({ location: event.target.value })
                  }
                  autoComplete="address-level2"
                  placeholder="Ville, pays"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor={fieldId("website")}>Site web</FieldLabel>
                <Input
                  id={fieldId("website")}
                  type="url"
                  value={profile.website}
                  onChange={(event) =>
                    updateProfile({ website: event.target.value })
                  }
                  autoComplete="url"
                  placeholder="https://exemple.fr"
                />
              </Field>
              <FieldSeparator />
              <Field>
                <FieldLabel htmlFor={fieldId("avatarUrl")}>
                  Photo de profil
                </FieldLabel>
                <Input
                  id={fieldId("avatarUrl")}
                  type="url"
                  value={profile.avatarUrl}
                  onChange={(event) =>
                    updateProfile({ avatarUrl: event.target.value })
                  }
                  placeholder="https://exemple.fr/avatar.png"
                />
                <FieldDescription>
                  Laissez vide pour afficher vos initiales.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor={fieldId("bio")}>Bio</FieldLabel>
                <Textarea
                  id={fieldId("bio")}
                  value={profile.bio}
                  onChange={(event) =>
                    updateProfile({ bio: event.target.value })
                  }
                  placeholder="Parlez de vous en quelques mots."
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button variant="outline" onClick={resetProfile}>
              <RotateCcwIcon data-icon="inline-start" />
              Réinitialiser
            </Button>
          </div>
        </CardContent>
      </Card>
      <ProfilePreview profile={profile} />
    </div>
  )
}

function ProfilePreview({ profile }: { profile: Profile }) {
  const initials = profile.name.trim().slice(0, 1).toUpperCase() || "?"

  return (
    <Card className="h-fit overflow-hidden">
      <div className="h-24 bg-muted" />
      <CardContent className="-mt-10 flex flex-col gap-4">
        <Avatar className="size-20 ring-4 ring-background">
          {profile.avatarUrl ? (
            <AvatarImage src={profile.avatarUrl} alt={profile.name} />
          ) : null}
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">
            {profile.name || "Votre nom"}
          </h2>
          <p className="text-sm text-muted-foreground">
            @{profile.username || "utilisateur"}
          </p>
          {profile.userId ? (
            <p className="text-xs text-muted-foreground">ID {profile.userId}</p>
          ) : null}
        </div>
        {profile.role ? <p className="text-sm">{profile.role}</p> : null}
        <Separator />
        <div className="flex flex-col gap-2 text-sm">
          {profile.email ? (
            <p className="truncate text-muted-foreground">{profile.email}</p>
          ) : null}
          {profile.location ? (
            <p className="text-muted-foreground">{profile.location}</p>
          ) : null}
          {profile.bio ? <p className="whitespace-pre-wrap">{profile.bio}</p> : null}
        </div>
        {profile.website ? (
          <Link
            href={profile.website}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Voir le site
          </Link>
        ) : null}
      </CardContent>
    </Card>
  )
}
