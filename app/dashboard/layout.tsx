"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Sidebar } from "@/components/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const [currentPage, setCurrentPage] = useState("dashboard")

  useEffect(() => {
    const userData = localStorage.getItem("180pi-user")
    if (!userData) {
      router.push("/")
      return
    }

    // Set current page based on pathname
    if (pathname.includes("/upload")) setCurrentPage("upload")
    else if (pathname.includes("/kpi")) setCurrentPage("kpi")
    else if (pathname.includes("/report")) setCurrentPage("report")
    else if (pathname.includes("/settings")) setCurrentPage("settings")
    else setCurrentPage("dashboard")
  }, [router, pathname])

  const handlePageChange = (page: string) => {
    setCurrentPage(page)
    switch (page) {
      case "dashboard":
        router.push("/dashboard")
        break
      case "upload":
        router.push("/upload")
        break
      case "kpi":
        router.push("/kpi")
        break
      case "report":
        router.push("/report")
        break
      case "settings":
        router.push("/settings")
        break
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={handlePageChange} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
