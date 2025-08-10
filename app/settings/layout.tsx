"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sidebar } from "@/components/sidebar"

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [currentPage] = useState("settings")

  useEffect(() => {
    const userData = localStorage.getItem("180pi-user")
    if (!userData) {
      router.push("/")
      return
    }
  }, [router])

  const handlePageChange = (page: string) => {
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
