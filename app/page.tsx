import Link from "next/link"
import { Suspense } from "react"

import { FeedSkeleton } from "@/components/feed-skeleton"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getPosts, type Post } from "@/lib/posts"

function PostCard({ post }: { post: Post }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>@{post.username}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap">{post.content}</p>
      </CardContent>
      <CardFooter>
        <time className="text-xs text-muted-foreground" dateTime={post.created_at}>
          {post.created_at}
        </time>
      </CardFooter>
    </Card>
  )
}

function LoginPrompt() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Connectez-vous</CardTitle>
        <CardDescription>
          Connectez-vous pour consulter le fil d&apos;actualité.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Link href="/login" className={buttonVariants()}>
          Se connecter
        </Link>
      </CardContent>
    </Card>
  )
}

async function FeedSection() {
  const result = await getPosts()

  if (result.status === "unauthenticated") {
    return <LoginPrompt />
  }

  if (result.status === "error") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Le fil est indisponible</CardTitle>
          <CardDescription>Réessayez dans un instant.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  if (result.posts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Aucun message</CardTitle>
          <CardDescription>Le fil est vide pour le moment.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {result.posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Fil d&apos;actualité</h1>
      <Suspense fallback={<FeedSkeleton />}>
        <FeedSection />
      </Suspense>
    </div>
  )
}
