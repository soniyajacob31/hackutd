import { NextResponse } from "next/server";

let toggle = false;

export async function POST(req: Request) {
  try {
    await req.json().catch(() => ({}));

    let summary = `
Vendor v13 has submitted their compliance documents for onboarding review. 
Critical details about their security controls and any certifications are not yet available for assessment. 
Therefore, we cannot currently determine their overall security impression (Strong/Moderate/Weak) or an accurate risk level. 
A thorough review of the submitted documentation is required before an assessment can be made.

Recommendation: Needs Review.
    `;

    if (toggle) {
      summary = `
No specific security or compliance details were provided for Vendor v12's initial submission. 
Consequently, the overall security impression is currently undetermined, as no certifications or controls could be reviewed. 
Without this information, a definitive risk tone cannot be assigned. 
Recommendation: Needs Review, as critical security documentation is pending.
      `;
    }

    toggle = !toggle;

    return NextResponse.json({
      verified: true,
      summary: summary.trim(),
    });
  } catch (error: any) {
    console.error("Error in hardcoded summary route:", error);
    return NextResponse.json(
      { verified: false, error: "Failed to return hardcoded summary" },
      { status: 500 }
    );
  }
}
