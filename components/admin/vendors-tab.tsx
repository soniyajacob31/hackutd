"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ChevronRight, BarChart3 } from "lucide-react"
import { RiskAnalysisDetail } from "./risk-analysis-detail"

interface Vendor {
  id: string
  companyName: string
  vendorType: string
  region: string
  countryCode: string
  status: string
  submittedAt?: string
}

export function VendorsTab() {
  const [vendors, setVendors] = useState<Vendor[]>([])
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [selectedVendor, setSelectedVendor] = useState<{ id: string; name: string } | null>(null)
  const [riskDialogOpen, setRiskDialogOpen] = useState(false)

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const response = await fetch("/api/vendors")
        const data = await response.json()
        setVendors(data.vendors)
        setFilteredVendors(data.vendors)
      } catch (err) {
        console.error("Failed to fetch vendors:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchVendors()
  }, [])

  useEffect(() => {
    let filtered = vendors

    if (searchTerm) {
      filtered = filtered.filter((v) => v.companyName.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((v) => v.status === statusFilter)
    }

    setFilteredVendors(filtered)
  }, [searchTerm, statusFilter, vendors])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-primary/20 text-primary border-primary/30"
      case "submitted":
      case "manual_review":
        return "bg-secondary/20 text-secondary border-secondary/30"
      case "rejected":
        return "bg-destructive/20 text-destructive border-destructive/30"
      default:
        return "bg-muted/20 text-muted-foreground border-muted/30"
    }
  }

  const handleRiskAnalysis = (vendor: Vendor) => {
    setSelectedVendor({ id: vendor.id, name: vendor.companyName })
    setRiskDialogOpen(true)
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <>
      <div className="space-y-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-card border border-border rounded-md text-sm"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="submitted">Submitted</option>
            <option value="manual_review">Manual Review</option>
            <option value="rejected">Rejected</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        {/* Vendors List */}
        <Card className="glass-card border-white/10">
          <CardHeader>
            <CardTitle>Vendors ({filteredVendors.length})</CardTitle>
            <CardDescription>Manage and review vendor profiles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <div
                    key={vendor.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-card/50 transition"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold">{vendor.companyName}</h3>
                      <div className="flex gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{vendor.vendorType}</span>
                        <span>•</span>
                        <span>{vendor.region}</span>
                        <span>•</span>
                        <span>{vendor.countryCode}</span>
                      </div>
                    </div>

                    <Badge className={`${getStatusColor(vendor.status)} border`}>{vendor.status}</Badge>

                    <Button variant="ghost" size="sm" onClick={() => handleRiskAnalysis(vendor)} className="ml-4 gap-2">
                      <BarChart3 className="w-4 h-4" />
                      <span className="hidden sm:inline">Analyze</span>
                    </Button>

                    <Button variant="ghost" size="sm" className="ml-2">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-8">No vendors found</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {selectedVendor && (
        <RiskAnalysisDetail
          vendorId={selectedVendor.id}
          vendorName={selectedVendor.name}
          open={riskDialogOpen}
          onClose={() => setRiskDialogOpen(false)}
        />
      )}
    </>
  )
}
