import { Suspense } from "react"
import SignInForm from "@/features/auth/components/sign-in-form"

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
