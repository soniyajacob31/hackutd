"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface AIComplianceCardProps {
  summary: string;
  riskScore: number;
}

export default function AIComplianceCard({ summary, riskScore }: AIComplianceCardProps) {
  // Pick color & label based on risk score
  const getRiskLabel = (score: number) => {
    if (score >= 80) return { label: "Low Risk", color: "bg-green-500" };
    if (score >= 50) return { label: "Medium Risk", color: "bg-yellow-500" };
    return { label: "High Risk", color: "bg-red-500" };
  };

  const { label, color } = getRiskLabel(riskScore);

  return (
    <Card className="w-full max-w-xl border border-neutral-700 bg-neutral-900 text-neutral-100 shadow-md">
      <CardHeader className="flex flex-col items-start gap-2">
        <CardTitle className="text-xl font-semibold">AI Compliance Summary</CardTitle>
        <Badge className={`${color} text-white font-medium px-3 py-1`}>{label}</Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-neutral-300 whitespace-pre-line">
          {summary || "No AI summary available yet."}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Risk Score</span>
            <span className="text-sm font-semibold">{riskScore}/100</span>
          </div>
          <Progress value={riskScore} className="h-2 bg-neutral-700" />
        </div>
      </CardContent>
    </Card>
  );
}
