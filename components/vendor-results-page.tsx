"use client";
import React from "react";

interface VendorResultsPageProps {
  vendorId: string;
  summary?: string;
  risk?: number;
  onReset: () => void;
}

export function VendorResultsPage({ vendorId, summary, risk, onReset }: VendorResultsPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-6">
      <div className="max-w-2xl w-full bg-card text-card-foreground shadow-lg rounded-2xl p-8 space-y-6 text-center">
        <h2 className="text-2xl font-semibold">AI Compliance Summary</h2>

        <div
          className={`inline-block px-4 py-2 rounded-full text-white font-medium ${
            (risk ?? 0) >= 70
              ? "bg-green-500"
              : (risk ?? 0) >= 40
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        >
          {(risk ?? 0) >= 70
            ? "Low Risk"
            : (risk ?? 0) >= 40
            ? "Medium Risk"
            : "High Risk"}
        </div>

        <p className="text-sm leading-relaxed whitespace-pre-line">
          {summary || "No AI summary available yet."}
        </p>

        <div className="mt-4">
          <p className="font-semibold mb-1">Risk Score</p>
          <div className="w-full bg-muted h-2 rounded-full">
            <div
              className="h-2 rounded-full bg-sky-400 transition-all"
              style={{ width: `${risk || 0}%` }}
            />
          </div>
          <p className="mt-2 text-sm font-bold">{risk || 0}/100</p>
        </div>

        <button
          onClick={onReset}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition"
        >
          Back to Onboarding
        </button>
      </div>
    </div>
  );
}
