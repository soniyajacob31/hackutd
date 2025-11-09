import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const { email, password } = await request.json()

  // Demo credentials
  const demoEmail = "admin@example.com"
  const demoPassword = "demo123"

  if (email === demoEmail && password === demoPassword) {
    const token = Buffer.from(`${email}:${Date.now()}`).toString("base64")

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: "admin-001",
        email,
        name: "Admin User",
        role: "admin",
      },
    })
  }

  return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
}
