import { NextResponse } from "next/server";

// Mock verification route (always passes)
export async function POST() {
  // Optional: simulate a short delay for realism
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return NextResponse.json({
    ok: true,
    message: "Verification passed!",
  });
}
