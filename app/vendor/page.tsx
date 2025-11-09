"use client";

import { useState } from "react";
import { VendorOnboardingForm } from "@/components/vendor-onboarding-form";
import AIComplianceCard from "@/components/AIComplianceCard";

export default function VendorPortal() {
  const [submitted, setSubmitted] = useState(false);
  const [vendorId, setVendorId] = useState<string | null>(null);
  const [summary, setSummary] = useState("");
  const [riskScore, setRiskScore] = useState(0);
  const [loading, setLoading] = useState(false);

  // Called when vendor form is submitted
  const handleFormSubmit = async (id: string) => {
    setVendorId(id);
    setSubmitted(true);
    setLoading(true);

    try {
      // Normally you’d fetch the vendor’s real data from Supabase
      const vendorText = `Vendor ID: ${id}. Compliance documents and registration data submitted for review.`;

      // Send vendor data to Gemini AI endpoints
      const summaryRes = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: vendorText }),
      });

      const riskRes = await fetch("/api/ai/risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: vendorText }),
      });

      const { summary } = await summaryRes.json();
      const { risk } = await riskRes.json();

      setSummary(summary);
      setRiskScore(risk);
    } catch (error) {
      console.error("Gemini analysis error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Reset back to onboarding form
  const handleReset = () => {
    setSubmitted(false);
    setVendorId(null);
    setSummary("");
    setRiskScore(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 py-10">
      {!submitted ? (
        <VendorOnboardingForm onSubmit={handleFormSubmit} />
      ) : (
        <div className="w-full max-w-2xl text-center space-y-6">
          {loading ? (
            <div className="flex flex-col items-center space-y-4">
              <div className="h-6 w-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-neutral-400 text-sm">
                Analyzing vendor documents with Gemini AI...
              </p>
            </div>
          ) : (
            <AIComplianceCard summary={summary} riskScore={riskScore} />
          )}

          <button
            onClick={handleReset}
            className="px-4 py-2 mt-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
          >
            Back to Onboarding
          </button>
        </div>
      )}
    </div>
  );
}
