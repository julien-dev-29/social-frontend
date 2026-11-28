import {
  defaultProfile,
  profileKeys,
  type Profile,
} from "@/lib/profile"

const storageKey = "social-profile:v2"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") {
    return null
  }

  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) {
      return null
    }

    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) {
      return null
    }

    const profile: Profile = { ...defaultProfile }
    for (const key of profileKeys) {
      const value = parsed[key]
      if (typeof value === "string") {
        profile[key] = value
      }
    }

    return profile
  } catch {
    return null
  }
}

export function saveProfile(profile: Profile): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(profile))
  } catch {
    return
  }
}

export function clearProfile(): void {
  if (typeof window === "undefined") {
    return
  }

  try {
    window.localStorage.removeItem(storageKey)
  } catch {
    return
  }
}

let cache: Profile | null = null
const listeners = new Set<() => void>()

function emit(): void {
  for (const listener of listeners) {
    listener()
  }
}

export function subscribeProfile(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function getProfileSnapshot(): Profile {
  if (cache === null) {
    cache = loadProfile() ?? { ...defaultProfile }
  }
  return cache
}

export function getProfileServerSnapshot(): Profile {
  return defaultProfile
}

export function setProfile(profile: Profile): void {
  cache = profile
  saveProfile(profile)
  emit()
}

export function updateProfile(patch: Partial<Profile>): void {
  setProfile({ ...getProfileSnapshot(), ...patch })
}

export function resetProfile(): void {
  cache = { ...defaultProfile }
  clearProfile()
  emit()
}
