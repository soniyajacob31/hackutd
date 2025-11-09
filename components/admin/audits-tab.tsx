"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, AlertCircle, Edit2 } from "lucide-react"

const AUDIT_LOGS = [
  {
    id: "a1",
    vendorId: "v1",
    vendorName: "TechCorp US",
    actor: "admin@example.com",
    action: "approved",
    detail: "Vendor approved after security review",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "a2",
    vendorId: "v3",
    vendorName: "PaymentHub India",
    actor: "system",
    action: "submitted",
    detail: "Vendor submitted for analysis",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
  },
  {
    id: "a3",
    vendorId: "v5",
    vendorName: "GlobalTrade China",
    actor: "admin@example.com",
    action: "rejected",
    detail: "High-risk profile - fraud detection triggered",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: "a4",
    vendorId: "v4",
    vendorName: "SecureCloud Nigeria",
    actor: "system",
    action: "manual_review",
    detail: "Flagged for manual security review",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
  },
  {
    id: "a5",
    vendorId: "v7",
    vendorName: "TechCorp Canada",
    actor: "admin@example.com",
    action: "updated",
    detail: "Contact information updated",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
]

export function AuditsTab() {
  const getActionColor = (action: string) => {
    switch (action) {
      case "approved":
        return "bg-primary/20 text-primary border-primary/30"
      case "rejected":
        return "bg-destructive/20 text-destructive border-destructive/30"
      case "manual_review":
        return "bg-secondary/20 text-secondary border-secondary/30"
      case "submitted":
        return "bg-accent/20 text-accent border-accent/30"
      case "updated":
        return "bg-muted/20 text-muted-foreground border-muted/30"
      default:
        return "bg-muted/20 text-muted-foreground border-muted/30"
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case "approved":
        return <CheckCircle2 className="w-4 h-4" />
      case "rejected":
        return <AlertCircle className="w-4 h-4" />
      case "updated":
        return <Edit2 className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Audit Logs */}
      <Card className="glass-card border-white/10">
        <CardHeader>
          <CardTitle>Audit Logs</CardTitle>
          <CardDescription>Complete history of vendor management actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {AUDIT_LOGS.map((log) => (
              <div key={log.id} className="flex items-start gap-4 p-4 border border-border rounded-lg">
                <div className="mt-1 text-muted-foreground">{getActionIcon(log.action)}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{log.vendorName}</h3>
                    <Badge className={`${getActionColor(log.action)} border`}>{log.action}</Badge>
                  </div>

                  <p className="text-sm text-muted-foreground mt-1">{log.detail}</p>

                  <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                    <span>By: {log.actor}</span>
                    <span>•</span>
                    <span>{log.timestamp.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
