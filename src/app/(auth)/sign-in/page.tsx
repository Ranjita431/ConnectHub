"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signInSchema, type SignInFormValues } from "@/lib/validations/auth"

function SignInForm() {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const registered = searchParams.get("registered") === "true"

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  })

  function onSubmit() {
    // Demo only: no credentials are stored or sent.
    router.push("/home")
  }

  return (
    <div className="w-full max-w-md">
      <div className="border-hub-border bg-hub-surface shadow-hub-primary/5 rounded-3xl border p-7 shadow-xl sm:p-9">
        <div className="mb-8 text-center">
          <div className="bg-hub-primary-soft text-hub-primary mx-auto flex size-14 items-center justify-center rounded-2xl">
            <LockKeyhole size={25} />
          </div>

          <h1 className="editorial-heading text-hub-title mt-6 text-3xl">
            Welcome back
          </h1>

          <p className="text-hub-muted mt-2 text-sm leading-6">
            Sign in to continue connecting with your community.
          </p>
        </div>

        {registered && (
          <div className="mb-5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Registration demo completed! You can now sign in.
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="email"
              className="text-hub-body mb-2 block text-sm font-semibold"
            >
              Email address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="text-hub-subtle absolute top-1/2 left-4 -translate-y-1/2"
              />

              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
                className="border-hub-border-control bg-hub-input-surface text-hub-ink placeholder:text-hub-placeholder focus:border-hub-focus focus:ring-hub-focus/15 hover:border-hub-primary-border h-12 w-full rounded-xl border pr-4 pl-11 text-sm transition outline-none focus:ring-4"
              />
            </div>

            {errors.email && (
              <p
                id="email-error"
                role="alert"
                className="text-hub-danger mt-1.5 text-xs"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-hub-body text-sm font-semibold"
              >
                Password
              </label>

              <button
                type="button"
                onClick={() => {
                  // Password recovery is not implemented in this demo.
                }}
                className="text-hub-primary hover:text-hub-primary-hover text-xs font-semibold transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <div className="relative">
              <LockKeyhole
                size={18}
                className="text-hub-subtle absolute top-1/2 left-4 -translate-y-1/2"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
                {...register("password")}
                className="border-hub-border-control bg-hub-input-surface text-hub-ink placeholder:text-hub-placeholder focus:border-hub-focus focus:ring-hub-focus/15 hover:border-hub-primary-border h-12 w-full rounded-xl border pr-12 pl-11 text-sm transition outline-none focus:ring-4"
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="text-hub-subtle hover:text-hub-body absolute top-1/2 right-4 -translate-y-1/2 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p
                id="password-error"
                role="alert"
                className="text-hub-danger mt-1.5 text-xs"
              >
                {errors.password.message}
              </p>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-2.5">
            <input
              type="checkbox"
              {...register("rememberMe")}
              className="accent-hub-primary border-hub-border-control size-4 rounded"
            />
            <span className="text-hub-body text-sm">Remember me</span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-hub-primary hover:bg-hub-primary-hover focus-visible:outline-hub-focus shadow-hub-primary/15 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Sign in
            <ArrowRight size={17} />
          </button>
        </form>

        <div className="my-7 flex items-center gap-4">
          <div className="bg-hub-divider h-px flex-1" />
          <span className="text-hub-muted text-xs font-medium">
            CONNECT WITH CONFIDENCE
          </span>
          <div className="bg-hub-divider h-px flex-1" />
        </div>

        <div className="text-hub-muted flex items-center justify-center gap-2 text-xs">
          <ShieldCheck size={16} className="text-hub-success" />
          Your privacy matters to us.
        </div>

        <p className="text-hub-muted mt-7 text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="text-hub-primary hover:text-hub-primary-hover font-semibold transition-colors"
          >
            Create an account
          </Link>
        </p>
      </div>

      <p className="text-hub-muted mt-5 text-center text-xs">
        This is a demonstration interface. No credentials are stored.
      </p>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="text-hub-muted flex min-h-[60vh] items-center justify-center text-sm">
          Loading sign in...
        </div>
      }
    >
      <SignInForm />
    </Suspense>
  )
}
