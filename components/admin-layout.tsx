"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { LogOut, Menu } from "lucide-react"

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [checkedLogin, setCheckedLogin] = useState(false)
  const [userEmail, setUserEmail] = useState("")

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    const email = localStorage.getItem("userEmail")

    if (!loggedIn) {
      router.replace("/login")
    } else {
      setUserEmail(email || "admin@example.com")
      setCheckedLogin(true)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    setCheckedLogin(false)
    router.replace("/login")
  }

  if (!checkedLogin) return null

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-64 bg-card/50 border-r border-border p-6 hidden lg:block">
          <div className="text-xl font-bold gradient-text mb-8">OnDeck Admin</div>
          <nav className="space-y-3 text-sm">
  <button
    onClick={() => window.dispatchEvent(new CustomEvent("changeTab", { detail: "overview" }))}
    className="block w-full text-left text-muted-foreground hover:text-primary transition"
  >
    Overview
  </button>
  <button
    onClick={() => window.dispatchEvent(new CustomEvent("changeTab", { detail: "vendors" }))}
    className="block w-full text-left text-muted-foreground hover:text-primary transition"
  >
    Vendors
  </button>
  <button
    onClick={() => window.dispatchEvent(new CustomEvent("changeTab", { detail: "queues" }))}
    className="block w-full text-left text-muted-foreground hover:text-primary transition"
  >
    Processing
  </button>
  <button
    onClick={() => window.dispatchEvent(new CustomEvent("changeTab", { detail: "audits" }))}
    className="block w-full text-left text-muted-foreground hover:text-primary transition"
  >
    Audit Logs
  </button>
</nav>


        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-40 backdrop-blur-md bg-card/50 border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-bold">Dashboard</h1>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium">{userEmail}</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}
