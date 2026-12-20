import { NextResponse } from "next/server"
import { signUpSchema } from "@/features/auth/schemas/auth"
import { registerUser } from "@/lib/demo-users"

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()

    const validation = signUpSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your registration details.",
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const { fullName, email, password } = validation.data

    const user = registerUser(fullName, email, password)

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email already exists.",
        },
        { status: 409 },
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully.",
        user: {
          id: user.id,
          name: user.fullName,
          email: user.email,
        },
      },
      { status: 201 },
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
