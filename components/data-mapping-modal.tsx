"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertTriangle, XCircle } from "lucide-react"

interface DataMappingModalProps {
  isOpen: boolean
  onClose: () => void
  fileName: string
}

const sampleData = [
  { Date: "2024-01-01", Energy_kWh: "1250", Employees: "45", Water_L: "890", Gender: "M" },
  { Date: "2024-01-02", Energy_kWh: "1180", Employees: "45", Water_L: "920", Gender: "F" },
  { Date: "2024-01-03", Energy_kWh: "1320", Employees: "47", Water_L: "875", Gender: "" },
  { Date: "2024-01-04", Energy_kWh: "1290", Employees: "46", Water_L: "905", Gender: "M" },
  { Date: "2024-01-05", Energy_kWh: "1150", Employees: "44", Water_L: "880", Gender: "F" },
  { Date: "2024-01-06", Energy_kWh: "1400", Employees: "48", Water_L: "950", Gender: "M" },
  { Date: "2024-01-07", Energy_kWh: "1350", Employees: "47", Water_L: "920", Gender: "" },
  { Date: "2024-01-08", Energy_kWh: "1200", Employees: "45", Water_L: "890", Gender: "F" },
  { Date: "2024-01-09", Energy_kWh: "1280", Employees: "46", Water_L: "910", Gender: "M" },
  { Date: "2024-01-10", Energy_kWh: "1220", Employees: "45", Water_L: "885", Gender: "F" },
]

const esgFields = [
  "Energy Consumption (kWh)",
  "Water Usage (Liters)",
  "Employee Count",
  "Employee Gender",
  "Reporting Date",
  "Waste Generated (kg)",
  "Carbon Emissions (tCO2e)",
  "Renewable Energy (%)",
  "Not Mapped",
]

export function DataMappingModal({ isOpen, onClose, fileName }: DataMappingModalProps) {
  const [step, setStep] = useState(1)
  const [mappings, setMappings] = useState({
    Date: "Reporting Date",
    Energy_kWh: "Energy Consumption (kWh)",
    Employees: "Employee Count",
    Water_L: "Water Usage (Liters)",
    Gender: "Employee Gender",
  })

  const getValidationStatus = (column: string, value: string) => {
    if (column === "Gender" && value === "") return "error"
    if (column === "Water_L" && Number.parseInt(value) > 900) return "warning"
    return "valid"
  }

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

  const handleNext = () => {
    if (step < 3) setStep(step + 1)
    else onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Data Mapping & Preview</DialogTitle>
          <DialogDescription>
            Step {step} of 3: {step === 1 ? "Preview Data" : step === 2 ? "Map Columns" : "Validation Results"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    stepNum <= step ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {stepNum}
                </div>
                {stepNum < 3 && <div className={`w-12 h-0.5 ${stepNum < step ? "bg-purple-600" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>

          {/* Step 1: Data Preview */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Data Preview</CardTitle>
                <CardDescription>First 10 rows from {fileName}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b">
                        {Object.keys(sampleData[0]).map((header) => (
                          <th key={header} className="text-left p-3 font-medium bg-gray-50">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sampleData.map((row, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          {Object.values(row).map((value, cellIndex) => (
                            <td key={cellIndex} className="p-3">
                              {value || <span className="text-gray-400 italic">empty</span>}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Column Mapping */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Map Columns to ESG Fields</CardTitle>
                <CardDescription>Map your data columns to standard ESG metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.keys(mappings).map((column) => (
                    <div key={column} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{column}</div>
                        <div className="text-sm text-gray-500">
                          Sample: {sampleData[0][column as keyof (typeof sampleData)[0]]}
                        </div>
                      </div>
                      <div className="w-64">
                        <Select
                          value={mappings[column as keyof typeof mappings]}
                          onValueChange={(value) => setMappings((prev) => ({ ...prev, [column]: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {esgFields.map((field) => (
                              <SelectItem key={field} value={field}>
                                {field}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Validation Results */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Validation Results</CardTitle>
                <CardDescription>Review data quality and validation status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex space-x-4">
                    <Badge variant="outline" className="text-green-600 border-green-200">
                      ✓ 8 Valid Rows
                    </Badge>
                    <Badge variant="outline" className="text-yellow-600 border-yellow-200">
                      ⚠ 2 Warnings
                    </Badge>
                    <Badge variant="outline" className="text-red-600 border-red-200">
                      ✗ 2 Errors
                    </Badge>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Row</th>
                          <th className="text-left p-2">Status</th>
                          <th className="text-left p-2">Date</th>
                          <th className="text-left p-2">Energy</th>
                          <th className="text-left p-2">Employees</th>
                          <th className="text-left p-2">Water</th>
                          <th className="text-left p-2">Gender</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sampleData.map((row, index) => {
                          const hasError = row.Gender === ""
                          const hasWarning = Number.parseInt(row.Water_L) > 900
                          const status = hasError ? "error" : hasWarning ? "warning" : "valid"

                          return (
                            <tr key={index} className="border-b">
                              <td className="p-2">{index + 1}</td>
                              <td className="p-2">{getStatusIcon(status)}</td>
                              <td className="p-2">{row.Date}</td>
                              <td className="p-2">{row.Energy_kWh}</td>
                              <td className="p-2">{row.Employees}</td>
                              <td className="p-2 flex items-center space-x-1">
                                <span>{row.Water_L}</span>
                                {hasWarning && <AlertTriangle className="h-3 w-3 text-yellow-500" />}
                              </td>
                              <td className="p-2 flex items-center space-x-1">
                                <span>{row.Gender || <span className="text-red-500 italic">missing</span>}</span>
                                {hasError && <XCircle className="h-3 w-3 text-red-500" />}
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => (step > 1 ? setStep(step - 1) : onClose())}>
              {step > 1 ? "Previous" : "Cancel"}
            </Button>
            <Button onClick={handleNext} className="bg-purple-600 hover:bg-purple-700">
              {step < 3 ? "Next" : "Complete"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
