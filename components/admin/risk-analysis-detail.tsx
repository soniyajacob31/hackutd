"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2, Zap } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface RiskScore {
  vendorId: string
  score: number
  level: "low" | "medium" | "high"
  reasons: string[]
  aiSummary: string
}

interface RiskAnalysisDetailProps {
  vendorId: string
  vendorName: string
  open: boolean
  onClose: () => void
}

export function RiskAnalysisDetail({ vendorId, vendorName, open, onClose }: RiskAnalysisDetailProps) {
  const [riskScore, setRiskScore] = useState<RiskScore | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return

    const fetchRiskAnalysis = async () => {
      try {
        setError(null)
        const response = await fetch("/api/risk/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ vendorId }),
        })

        if (!response.ok) {
          const text = await response.text()
          throw new Error(`API error: ${response.status} - ${text}`)
        }

        const data = await response.json()
        setRiskScore(data.riskScore)
      } catch (err) {
        console.error("[v0] Failed to fetch risk analysis:", err)
        setError(err instanceof Error ? err.message : "Failed to load risk analysis")
      } finally {
        setLoading(false)
      }
    }

    fetchRiskAnalysis()
  }, [vendorId, open])

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-primary"
      case "medium":
        return "text-secondary"
      case "high":
        return "text-destructive"
      default:
        return "text-muted-foreground"
    }
  }

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-primary/10 border-primary/30"
      case "medium":
        return "bg-secondary/10 border-secondary/30"
      case "high":
        return "bg-destructive/10 border-destructive/30"
      default:
        return "bg-muted/10 border-muted/30"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Risk Analysis Report</DialogTitle>
        </DialogHeader>

        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <p className="text-center text-destructive py-8">{error}</p>
        ) : riskScore ? (
          <div className="space-y-6">
            {/* Risk Score Overview */}
            <div className={`p-6 rounded-lg border ${getRiskBgColor(riskScore.level)}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{vendorName}</h3>
                <Badge
                  className={`${riskScore.level === "low" ? "bg-primary/20 text-primary" : riskScore.level === "medium" ? "bg-secondary/20 text-secondary" : "bg-destructive/20 text-destructive"} border`}
                >
                  {riskScore.level.toUpperCase()} RISK
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Trust Score</p>
                  <div className="flex items-end gap-2">
                    <span className={`text-5xl font-bold ${getRiskColor(riskScore.level)}`}>{riskScore.score}</span>
                    <span className="text-muted-foreground mb-2">/100</span>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className="w-32 h-32 rounded-full border-4 flex items-center justify-center"
                    style={{
                      borderColor:
                        riskScore.level === "low"
                          ? "var(--primary)"
                          : riskScore.level === "medium"
                            ? "var(--secondary)"
                            : "var(--destructive)",
                    }}
                  >
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${getRiskColor(riskScore.level)}`}>{riskScore.score}%</div>
                      <p className="text-xs text-muted-foreground mt-1">Trust</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Summary */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  AI Analysis Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{riskScore.aiSummary}</p>
              </CardContent>
            </Card>

            {/* Risk Factors */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Risk Factors
                </CardTitle>
                <CardDescription>Compliance and security concerns identified</CardDescription>
              </CardHeader>
              <CardContent>
                {riskScore.reasons.length > 0 ? (
                  <ul className="space-y-2">
                    {riskScore.reasons.map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-3 bg-card/50 rounded-lg border border-border">
                        <AlertCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{reason}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">No risk factors identified</p>
                )}
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {riskScore.level === "high" && (
                    <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
                      <p className="text-sm font-semibold text-destructive mb-1">Manual Security Review Required</p>
                      <p className="text-xs text-muted-foreground">
                        This vendor requires manual investigation before approval due to high-risk profile.
                      </p>
                    </div>
                  )}

                  {riskScore.level === "medium" && (
                    <div className="p-3 bg-secondary/10 border border-secondary/30 rounded-lg">
                      <p className="text-sm font-semibold text-secondary mb-1">Request Additional Evidence</p>
                      <p className="text-xs text-muted-foreground">
                        Request ISO 27001, SOC 2 certification, and security policy documentation.
                      </p>
                    </div>
                  )}

                  {riskScore.level === "low" && (
                    <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
                      <p className="text-sm font-semibold text-primary mb-1">Ready for Approval</p>
                      <p className="text-xs text-muted-foreground">
                        Vendor meets security requirements. Schedule annual review for ongoing compliance.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t border-border">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
              {riskScore.level === "low" && <Button className="gap-2">Approve Vendor</Button>}
              {riskScore.level !== "low" && (
                <Button variant="outline" className="gap-2 bg-transparent">
                  Request Review
                </Button>
              )}
            </div>
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">Failed to load risk analysis</p>
        )}
      </DialogContent>
    </Dialog>
  )
}
