"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database, Download } from "lucide-react"
import { useToast } from "@/components/ui/toast"

interface SampleDataGeneratorProps {
  onGenerate: () => void
}

const sampleDatasets = [
  {
    name: "Energy & Emissions Dataset",
    description: "Monthly energy consumption and carbon emissions data",
    records: 365,
    columns: ["Date", "Energy_kWh", "Scope1_Emissions", "Scope2_Emissions", "Renewable_%"],
    size: "45 KB",
  },
  {
    name: "Employee Demographics",
    description: "Workforce diversity and employment metrics",
    records: 150,
    columns: ["Employee_ID", "Gender", "Age_Group", "Department", "Hire_Date", "Salary_Band"],
    size: "28 KB",
  },
  {
    name: "Water & Waste Management",
    description: "Resource consumption and waste generation data",
    records: 180,
    columns: ["Date", "Water_Liters", "Waste_Kg", "Recycled_Kg", "Composted_Kg"],
    size: "32 KB",
  },
]

export function SampleDataGenerator({ onGenerate }: SampleDataGeneratorProps) {
  const { showToast } = useToast()

  const handleGenerateSample = (dataset: (typeof sampleDatasets)[0]) => {
    // Simulate file generation and download
    const csvContent = generateSampleCSV(dataset)
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${dataset.name.toLowerCase().replace(/\s+/g, "_")}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    showToast({
      title: "Sample dataset generated!",
      description: `${dataset.name} has been downloaded and pre-filled.`,
      variant: "success",
    })

    onGenerate()
  }

  const generateSampleCSV = (dataset: (typeof sampleDatasets)[0]) => {
    const headers = dataset.columns.join(",")
    const rows = []

    for (let i = 0; i < Math.min(dataset.records, 10); i++) {
      const row = dataset.columns
        .map((col) => {
          if (col.includes("Date")) return `2024-01-${String(i + 1).padStart(2, "0")}`
          if (col.includes("Energy")) return String(1000 + Math.random() * 500)
          if (col.includes("Emissions")) return String(Math.random() * 100)
          if (col.includes("Gender")) return Math.random() > 0.5 ? "M" : "F"
          if (col.includes("Water")) return String(800 + Math.random() * 200)
          if (col.includes("Waste")) return String(Math.random() * 50)
          return String(Math.floor(Math.random() * 100))
        })
        .join(",")
      rows.push(row)
    }

    return [headers, ...rows].join("\n")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Database className="h-5 w-5" />
          <span>Test Data Generator</span>
        </CardTitle>
        <CardDescription>Generate sample ESG datasets to test the platform functionality</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sampleDatasets.map((dataset, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
              <div className="flex-1">
                <div className="font-medium">{dataset.name}</div>
                <div className="text-sm text-gray-500 mt-1">{dataset.description}</div>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline">{dataset.records} records</Badge>
                  <Badge variant="outline">{dataset.columns.length} columns</Badge>
                  <Badge variant="outline">{dataset.size}</Badge>
                </div>
                <div className="text-xs text-gray-400 mt-1">Columns: {dataset.columns.join(", ")}</div>
              </div>
              <Button onClick={() => handleGenerateSample(dataset)} className="bg-purple-600 hover:bg-purple-700">
                <Download className="h-4 w-4 mr-2" />
                Use Sample
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
