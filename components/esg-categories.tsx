"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Leaf, Droplets, Users, Shield } from "lucide-react"
import { useState } from "react"

interface ESGCategory {
  id: string
  title: string
  icon: React.ReactNode
  color: string
  kpis: Array<{
    name: string
    value: string
    unit: string
    status: "good" | "warning" | "poor"
  }>
}

const esgCategories: ESGCategory[] = [
  {
    id: "climate",
    title: "Climate",
    icon: <Leaf className="h-5 w-5" />,
    color: "bg-green-500",
    kpis: [
      { name: "Scope 1 Emissions", value: "1,250", unit: "tCO2e", status: "warning" },
      { name: "Scope 2 Emissions", value: "890", unit: "tCO2e", status: "good" },
      { name: "Energy Consumption", value: "125,000", unit: "kWh", status: "good" },
      { name: "Renewable Energy", value: "45", unit: "%", status: "warning" },
    ],
  },
  {
    id: "water-waste",
    title: "Water & Waste",
    icon: <Droplets className="h-5 w-5" />,
    color: "bg-blue-500",
    kpis: [
      { name: "Water Usage", value: "45,600", unit: "Liters", status: "good" },
      { name: "Waste Generated", value: "12.5", unit: "Tonnes", status: "good" },
      { name: "Recycling Rate", value: "78", unit: "%", status: "good" },
      { name: "Water Efficiency", value: "2.3", unit: "L/employee", status: "warning" },
    ],
  },
  {
    id: "labor",
    title: "Labor",
    icon: <Users className="h-5 w-5" />,
    color: "bg-purple-500",
    kpis: [
      { name: "Gender Ratio (F/M)", value: "40/60", unit: "%", status: "warning" },
      { name: "Pay Gap", value: "8", unit: "%", status: "poor" },
      { name: "Employee Turnover", value: "12", unit: "%", status: "good" },
      { name: "Training Hours", value: "32", unit: "hrs/employee", status: "good" },
    ],
  },
  {
    id: "governance",
    title: "Governance",
    icon: <Shield className="h-5 w-5" />,
    color: "bg-orange-500",
    kpis: [
      { name: "Board Independence", value: "67", unit: "%", status: "good" },
      { name: "Female Board Members", value: "33", unit: "%", status: "good" },
      { name: "Ethics Training", value: "95", unit: "%", status: "good" },
      { name: "Audit Frequency", value: "2", unit: "per year", status: "good" },
    ],
  },
]

export function ESGCategories() {
  const [openCategories, setOpenCategories] = useState<string[]>(["climate"])

  const toggleCategory = (categoryId: string) => {
    setOpenCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "poor":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      {esgCategories.map((category) => (
        <Collapsible
          key={category.id}
          open={openCategories.includes(category.id)}
          onOpenChange={() => toggleCategory(category.id)}
        >
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${category.color} text-white`}>{category.icon}</div>
                    <span>{category.title}</span>
                    <Badge variant="outline">{category.kpis.length} metrics</Badge>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openCategories.includes(category.id) ? "rotate-180" : ""
                    }`}
                  />
                </CardTitle>
              </CardHeader>
            </CollapsibleTrigger>

            <CollapsibleContent>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.kpis.map((kpi, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{kpi.name}</div>
                        <div className="text-xs text-gray-500">{kpi.unit}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-lg">{kpi.value}</span>
                        <Badge className={getStatusColor(kpi.status)}>{kpi.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      ))}
    </div>
  )
}
