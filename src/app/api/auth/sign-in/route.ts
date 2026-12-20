import { NextResponse } from "next/server"
import { signInSchema } from "@/features/auth/schemas/auth"
import { findUser, verifyPassword } from "@/lib/demo-users"

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()

    const validation = signInSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your email and password.",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const { email, password } = validation.data

    const user = findUser(email)

    if (!user || !verifyPassword(user, password)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email or password.",
        },
        { status: 401 },
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: "Sign-in successful.",
        user: {
          id: user.id,
          name: user.fullName,
          email: user.email,
        },
      },
      { status: 200 },
    )
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your request.",
      },
      { status: 500 },
    )
  }
}
