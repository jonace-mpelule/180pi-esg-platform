"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardStats } from "@/components/dashboard-stats"
import { DatasetList } from "@/components/dataset-list"

export default function DashboardPage() {
  const router = useRouter()
  const [companyName, setCompanyName] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("180pi-user")
    if (!userData) {
      router.push("/")
      return
    }
    const user = JSON.parse(userData)
    setCompanyName(user.companyName)
  }, [router])

  const stats = [
    {
      title: "Total Datasets",
      value: "12",
      subtitle: "+2 this month",
      color: "text-purple-600",
    },
    {
      title: "Validated Records",
      value: "8,450",
      subtitle: "94% accuracy rate",
      color: "text-green-600",
    },
    {
      title: "Reports Generated",
      value: "5",
      subtitle: "Ready for download",
      color: "text-blue-600",
    },
  ]

  const datasets = [
    { name: "Energy Consumption Q4 2024", status: "Validated", date: "2024-01-15", records: 1250 },
    { name: "Employee Demographics", status: "Errors", date: "2024-01-14", records: 450 },
    { name: "Water Usage Data", status: "Report Generated", date: "2024-01-13", records: 890 },
  ]

  if (!companyName) return <div>Loading...</div>

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {companyName}!</h1>
        <p className="text-gray-600">Here's an overview of your ESG reporting progress</p>
      </div>

      <DashboardStats stats={stats} />
      <DatasetList datasets={datasets} />
    </div>
  )
}
