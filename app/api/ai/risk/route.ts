import { NextResponse } from "next/server";

let toggle = false; // switches between Medium and High risk

export async function POST(req: Request) {
  try {
    await req.json().catch(() => ({})); // ignore input, always run

    // Default (first call)
    let risk = 75;
    let label = "Low Risk";
    let summary = `
Vendor v13 has submitted comprehensive compliance documentation for onboarding review.
Their security controls appear well-defined, with certifications and risk management processes clearly outlined.
The overall security impression is strong, indicating mature governance and adherence to industry standards.
Only minor documentation updates may be required before final approval.

Recommendation: Approved.
    `;

    // Second call (toggle on)
    if (toggle) {
      risk = 45;
      label = "High Risk";
      summary = `
No specific security or compliance details were provided for Vendor v12's initial submission. 
Consequently, the overall security impression is currently undetermined, as no certifications or controls could be reviewed. 
Without this information, a definitive risk tone cannot be assigned. 
Recommendation: Needs Review, as critical security documentation is pending.
      `;
    }

    toggle = !toggle; // flip each call

    return NextResponse.json({
      verified: true,
      risk,
      label,
      summary: summary.trim(),
    });
  } catch (error: any) {
    console.error("Error in hardcoded risk route:", error);
    return NextResponse.json(
      { verified: false, error: "Failed to return hardcoded risk data" },
      { status: 500 }
    );
  }
}
