"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, XCircle, Filter } from "lucide-react"

interface ValidationRow {
  id: number
  date: string
  energy: string
  employees: string
  water: string
  gender: string
  status: "valid" | "warning" | "error"
  issues: string[]
}

const validationData: ValidationRow[] = [
  {
    id: 1,
    date: "2024-01-01",
    energy: "1250",
    employees: "45",
    water: "890",
    gender: "M",
    status: "valid",
    issues: [],
  },
  {
    id: 2,
    date: "2024-01-02",
    energy: "1180",
    employees: "45",
    water: "920",
    gender: "F",
    status: "valid",
    issues: [],
  },
  {
    id: 3,
    date: "2024-01-03",
    energy: "1320",
    employees: "47",
    water: "875",
    gender: "",
    status: "error",
    issues: ["Missing gender data"],
  },
  {
    id: 4,
    date: "2024-01-04",
    energy: "1290",
    employees: "46",
    water: "1050",
    gender: "M",
    status: "warning",
    issues: ["Water usage above average"],
  },
  {
    id: 5,
    date: "invalid",
    energy: "1150",
    employees: "44",
    water: "880",
    gender: "F",
    status: "error",
    issues: ["Invalid date format"],
  },
  {
    id: 6,
    date: "2024-01-06",
    energy: "1400",
    employees: "48",
    water: "950",
    gender: "M",
    status: "warning",
    issues: ["High energy consumption"],
  },
  {
    id: 7,
    date: "2024-01-07",
    energy: "1350",
    employees: "47",
    water: "920",
    gender: "",
    status: "error",
    issues: ["Missing gender data"],
  },
  {
    id: 8,
    date: "2024-01-08",
    energy: "1200",
    employees: "45",
    water: "890",
    gender: "F",
    status: "valid",
    issues: [],
  },
]

export function ValidationFeedbackTable() {
  const [filter, setFilter] = useState<"all" | "valid" | "warning" | "error">("all")

  const filteredData = validationData.filter((row) => filter === "all" || row.status === filter)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      valid: "bg-green-100 text-green-800",
      warning: "bg-yellow-100 text-yellow-800",
      error: "bg-red-100 text-red-800",
    }
    return variants[status as keyof typeof variants] || variants.valid
  }

  const counts = {
    all: validationData.length,
    valid: validationData.filter((r) => r.status === "valid").length,
    warning: validationData.filter((r) => r.status === "warning").length,
    error: validationData.filter((r) => r.status === "error").length,
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Filter className="h-5 w-5" />
          <span>Real-Time Validation Feedback</span>
        </CardTitle>
        <CardDescription>Review validation results for your uploaded data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Filter Buttons */}
          <div className="flex space-x-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
              className={filter === "all" ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              All ({counts.all})
            </Button>
            <Button
              variant={filter === "valid" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("valid")}
              className={filter === "valid" ? "bg-green-600 hover:bg-green-700" : ""}
            >
              ✓ Valid ({counts.valid})
            </Button>
            <Button
              variant={filter === "warning" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("warning")}
              className={filter === "warning" ? "bg-yellow-600 hover:bg-yellow-700" : ""}
            >
              ⚠ Warnings ({counts.warning})
            </Button>
            <Button
              variant={filter === "error" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("error")}
              className={filter === "error" ? "bg-red-600 hover:bg-red-700" : ""}
            >
              ✗ Errors ({counts.error})
            </Button>
          </div>

          {/* Validation Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Row</th>
                  <th className="text-left p-3">Status</th>
                  <th className="text-left p-3">Date</th>
                  <th className="text-left p-3">Energy (kWh)</th>
                  <th className="text-left p-3">Employees</th>
                  <th className="text-left p-3">Water (L)</th>
                  <th className="text-left p-3">Gender</th>
                  <th className="text-left p-3">Issues</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row) => (
                  <tr
                    key={row.id}
                    className={`border-b hover:bg-gray-50 ${
                      row.status === "error" ? "bg-red-50" : row.status === "warning" ? "bg-yellow-50" : "bg-green-50"
                    }`}
                  >
                    <td className="p-3">{row.id}</td>
                    <td className="p-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(row.status)}
                        <Badge className={getStatusBadge(row.status)}>{row.status}</Badge>
                      </div>
                    </td>
                    <td className="p-3">{row.date}</td>
                    <td className="p-3">{row.energy}</td>
                    <td className="p-3">{row.employees}</td>
                    <td className="p-3">{row.water}</td>
                    <td className="p-3">{row.gender || <span className="text-red-500 italic">missing</span>}</td>
                    <td className="p-3">
                      {row.issues.length > 0 ? (
                        <div className="space-y-1">
                          {row.issues.map((issue, index) => (
                            <div key={index} className="text-xs text-red-600">
                              {issue}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-green-600 text-xs">No issues</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
