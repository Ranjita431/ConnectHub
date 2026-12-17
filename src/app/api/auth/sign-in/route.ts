import { NextResponse } from "next/server"
import { signInSchema } from "@/features/auth/schemas/auth"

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

    // Demo credentials only. No real authentication is performed.
    if (email !== "alex@example.com" || password !== "securepass123") {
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
          id: "alex",
          name: "Alex Morgan",
          email,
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
