import "server-only"

import { cookies } from "next/headers"

const backendOrigin = process.env.BACKEND_ORIGIN ?? "http://localhost:8081"
const sessionCookie = "session_id"

export type Post = {
  id: number
  content: string
  username: string
  created_at: string
}

export type PostsResult =
  | { status: "ok"; posts: Post[] }
  | { status: "unauthenticated" }
  | { status: "error" }

export async function getPosts(): Promise<PostsResult> {
  const session = (await cookies()).get(sessionCookie)?.value

  if (!session) {
    return { status: "unauthenticated" }
  }

  try {
    const response = await fetch(`${backendOrigin}/api/posts`, {
      headers: { cookie: `${sessionCookie}=${encodeURIComponent(session)}` },
      cache: "no-store",
    })

    if (response.status === 401) {
      return { status: "unauthenticated" }
    }

    if (!response.ok) {
      return { status: "error" }
    }

    return { status: "ok", posts: (await response.json()) as Post[] }
  } catch {
    return { status: "error" }
  }
}
