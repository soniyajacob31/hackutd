"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Zap } from "lucide-react"

const QUEUE_ITEMS = [
  {
    id: "q1",
    vendorId: "v3",
    vendorName: "PaymentHub India",
    type: "Compliance Verification",
    status: "processing",
    progress: 65,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "q2",
    vendorId: "v4",
    vendorName: "SecureCloud Nigeria",
    type: "Risk Analysis",
    status: "processing",
    progress: 45,
    createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
  },
  {
    id: "q3",
    vendorId: "v8",
    vendorName: "SecureData Australia",
    type: "Document Review",
    status: "queued",
    progress: 0,
    createdAt: new Date(Date.now() - 45 * 60 * 1000),
  },
  {
    id: "q4",
    vendorId: "v11",
    vendorName: "Acme Corp",
    type: "Full Onboarding",
    status: "queued",
    progress: 0,
    createdAt: new Date(Date.now() - 20 * 60 * 1000),
  },
]

export function QueuesTab() {
  const processingCount = QUEUE_ITEMS.filter((q) => q.status === "processing").length
  const queuedCount = QUEUE_ITEMS.filter((q) => q.status === "queued").length

  return (
    <div className="space-y-6">
      {/* Queue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="glass-card border-white/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Processing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{processingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently running</p>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-secondary" />
              Queued
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">{queuedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Waiting to process</p>
          </CardContent>
        </Card>
      </div>

      {/* Queue Items */}
      <Card className="glass-card border-white/10">
        <CardHeader>
          <CardTitle>Processing Queue</CardTitle>
          <CardDescription>Vendor onboarding and analysis tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {QUEUE_ITEMS.map((item) => (
              <div key={item.id} className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{item.vendorName}</h3>
                    <p className="text-sm text-muted-foreground">{item.type}</p>
                  </div>

                  <Badge
                    className={
                      item.status === "processing"
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-secondary/20 text-secondary border border-secondary/30"
                    }
                  >
                    {item.status === "processing" ? "Processing" : "Queued"}
                  </Badge>
                </div>

                {item.status === "processing" && (
                  <>
                    <div className="w-full bg-muted rounded-full h-2 mb-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.progress}% complete</p>
                  </>
                )}

                {item.status === "queued" && (
                  <p className="text-xs text-muted-foreground">Estimated wait: 2-5 minutes</p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
