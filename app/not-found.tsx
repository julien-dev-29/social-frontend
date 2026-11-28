import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "La page demandée n'existe pas.",
}

export default function NotFound() {
  return (
    <div className="flex w-full flex-1 items-center justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Page introuvable</CardTitle>
          <CardDescription>La page demandée n&apos;existe pas.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/" className={buttonVariants()}>
            Retour à l&apos;accueil
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
