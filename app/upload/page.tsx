"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { FileUpload } from "@/components/file-upload"
import { ColumnMapping } from "@/components/column-mapping"
import { ValidationResults } from "@/components/validation-results"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DataMappingModal } from "@/components/data-mapping-modal"
import { ValidationFeedbackTable } from "@/components/validation-feedback-table"
import { SampleDataGenerator } from "@/components/sample-data-generator"

export default function DataUploadPage() {
  const [columns] = useState([
    { name: "Date", detected: "Date (YYYY-MM-DD)", mapped: "reporting_date", status: "valid" },
    { name: "Energy_kWh", detected: "Number (kWh)", mapped: "energy_consumption", status: "valid" },
    { name: "Employees", detected: "Number", mapped: "employee_count", status: "valid" },
    { name: "Water_L", detected: "Number (Liters)", mapped: "water_usage", status: "warning" },
    { name: "Gender", detected: "Text", mapped: "employee_gender", status: "error" },
  ])

  const validationErrors = [
    { type: "error", message: "Column 'Gender': 15 missing values detected" },
    { type: "warning", message: "Column 'Water_L': Unusual spike in values detected" },
    { type: "info", message: "Date range: Jan 2024 - Dec 2024 (12 months)" },
  ]

  // Add state for the modal
  const [showMappingModal, setShowMappingModal] = useState(false)
  const [uploadedFileName, setUploadedFileName] = useState("")

  // Update the file upload handler
  const handleFileUpload = (file: File) => {
    setUploadedFileName(file.name)
    setShowMappingModal(true)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Data</h1>
        <p className="text-gray-600">Upload your operational data files for ESG analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <SampleDataGenerator onGenerate={() => setShowMappingModal(true)} />
          <FileUpload onFileSelect={handleFileUpload} />
          <ColumnMapping columns={columns} />
        </div>

        <div className="space-y-6">
          <ValidationResults errors={validationErrors} />

          <Card>
            <CardHeader>
              <CardTitle>Data Preview</CardTitle>
              <CardDescription>First 5 rows of your uploaded data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Date</th>
                      <th className="text-left p-2">Energy_kWh</th>
                      <th className="text-left p-2">Employees</th>
                      <th className="text-left p-2">Water_L</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2">2024-01-01</td>
                      <td className="p-2">1,250</td>
                      <td className="p-2">45</td>
                      <td className="p-2">890</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2">2024-01-02</td>
                      <td className="p-2">1,180</td>
                      <td className="p-2">45</td>
                      <td className="p-2">920</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2">2024-01-03</td>
                      <td className="p-2">1,320</td>
                      <td className="p-2">47</td>
                      <td className="p-2">875</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-4">
            <Button className="flex-1 bg-purple-600 hover:bg-purple-700">Process Data</Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Save Draft
            </Button>
          </div>
        </div>
      </div>
      <DataMappingModal
        isOpen={showMappingModal}
        onClose={() => setShowMappingModal(false)}
        fileName={uploadedFileName}
      />

      <ValidationFeedbackTable />
    </div>
  )
}
