"use client";

import { useState } from "react";

export default function OnboardingPage() {
  const [applicantType, setApplicantType] = useState("");
  const [caseId, setCaseId] = useState<string | null>(null);
  const [risk, setRisk] = useState<{ score: number; label: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [privacyAlert, setPrivacyAlert] = useState<string | null>(null);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setPrivacyAlert(null);
    setRisk(null);
    setCaseId(null);

    // 🧩 Step 1: Run Privacy Scan
    const privacyRes = await fetch(`${backendUrl}/privacy/scan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ applicant_type: applicantType }),
    });

    const privacyData = await privacyRes.json();

    if (privacyData.pii_detected) {
      setPrivacyAlert(`⚠️ Sensitive info detected: ${privacyData.matches.join(", ")}`);
      setLoading(false);
      return; // Stop here — don’t create the case yet
    }

    // ✅ Step 2: Create Onboarding Case
    const res = await fetch(`${backendUrl}/cases`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ applicant_type: applicantType }),
    });
    const data = await res.json();
    setCaseId(data.id);

    // ⚙️ Step 3: Get Fraud Score
    const riskRes = await fetch(`${backendUrl}/fraud/score/${data.id}`);
    const riskData = await riskRes.json();
    setRisk({ score: riskData.risk_score, label: riskData.risk_label });

    setLoading(false);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Vendor/Client Onboarding</h1>

      <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
        <input
          className="w-full border rounded p-2"
          placeholder="Enter applicant type or info"
          value={applicantType}
          onChange={(e) => setApplicantType(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 w-full"
        >
          {loading ? "Analyzing..." : "Submit"}
        </button>
      </form>

      {/* ⚠️ Privacy warning */}
      {privacyAlert && (
        <p className="text-red-600 font-medium mt-4">{privacyAlert}</p>
      )}

      {/* ✅ Case and risk results */}
      {caseId && (
        <div className="text-center">
          <p className="mt-4 text-gray-600">Case ID: <strong>{caseId}</strong></p>
          {risk && (
            <p className="mt-2 text-lg">
              Risk Score: <strong>{risk.score}</strong> —{" "}
              <span
                className={
                  risk.label === "High"
                    ? "text-red-600"
                    : risk.label === "Medium"
                    ? "text-yellow-600"
                    : "text-green-600"
                }
              >
                {risk.label} Risk
              </span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
