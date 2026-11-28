export type Profile = {
  userId: string
  name: string
  username: string
  email: string
  role: string
  location: string
  bio: string
  avatarUrl: string
  website: string
}

export const defaultProfile: Profile = {
  userId: "",
  name: "",
  username: "",
  email: "",
  role: "",
  location: "",
  bio: "",
  avatarUrl: "",
  website: "",
}

export const profileKeys = [
  "userId",
  "name",
  "username",
  "email",
  "role",
  "location",
  "bio",
  "avatarUrl",
  "website",
] as const satisfies readonly (keyof Profile)[]
