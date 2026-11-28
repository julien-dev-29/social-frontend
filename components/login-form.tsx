"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const loginSchema = z.object({
  email: z.email("Saisissez une adresse e-mail valide."),
  password: z.string().min(1, "Saisissez votre mot de passe."),
})

type LoginValues = z.infer<typeof loginSchema>

type LoginErrorResponse = {
  message?: string
  error?: string
  errors?: Partial<Record<keyof LoginValues, string>>
}

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter()
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  })
  const { errors, isSubmitting } = form.formState

  async function onSubmit(values: LoginValues) {
    form.clearErrors("root")

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | LoginErrorResponse
          | null
        const fieldErrors = payload?.errors

        if (fieldErrors?.email) {
          form.setError("email", { message: fieldErrors.email })
        }
        if (fieldErrors?.password) {
          form.setError("password", { message: fieldErrors.password })
        }

        if (!fieldErrors?.email && !fieldErrors?.password) {
          const message =
            payload?.message ??
            payload?.error ??
            (response.status === 401 || response.status === 403
              ? "E-mail ou mot de passe incorrect."
              : "La connexion a échoué. Réessayez.")

          form.setError("root", { message })
        }

        return
      }

      router.push("/")
      router.refresh()
    } catch {
      form.setError("root", {
        message: "Impossible de contacter le serveur.",
      })
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Connexion</CardTitle>
          <CardDescription>
            Saisissez vos identifiants pour accéder à votre compte.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name}>E-mail</FieldLabel>
                    <Input
                      {...field}
                      id={field.name}
                      type="email"
                      autoComplete="email"
                      placeholder="m@example.com"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center">
                      <FieldLabel htmlFor={field.name}>Mot de passe</FieldLabel>
                      <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                      >
                        Mot de passe oublié ?
                      </a>
                    </div>
                    <Input
                      {...field}
                      id={field.name}
                      type="password"
                      autoComplete="current-password"
                      aria-invalid={fieldState.invalid}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Field>
                {errors.root?.message && (
                  <FieldError>{errors.root.message}</FieldError>
                )}
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Connexion en cours..." : "Se connecter"}
                </Button>
                <Button variant="outline" type="button">
                  Se connecter avec Google
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <FieldDescription className="text-center">
            Pas encore de compte ? <a href="#">S&apos;inscrire</a>
          </FieldDescription>
        </CardFooter>
      </Card>
    </div>
  )
}
