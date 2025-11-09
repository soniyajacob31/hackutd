"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { OverviewTab } from "@/components/admin/overview-tab"
import { VendorsTab } from "@/components/admin/vendors-tab"
import { QueuesTab } from "@/components/admin/queues-tab"
import { AuditsTab } from "@/components/admin/audits-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  // 👇 add this hook right after useState
  useEffect(() => {
    const handleTabChange = (e: CustomEvent) => setActiveTab(e.detail)
    window.addEventListener("changeTab", handleTabChange as EventListener)
    return () => window.removeEventListener("changeTab", handleTabChange as EventListener)
  }, [])

  return (
    <AdminLayout>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
          <TabsTrigger value="queues">Processing</TabsTrigger>
          <TabsTrigger value="audits">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <OverviewTab />
        </TabsContent>

        <TabsContent value="vendors" className="mt-6">
          <VendorsTab />
        </TabsContent>

        <TabsContent value="queues" className="mt-6">
          <QueuesTab />
        </TabsContent>

        <TabsContent value="audits" className="mt-6">
          <AuditsTab />
        </TabsContent>
      </Tabs>
    </AdminLayout>
  )
}
