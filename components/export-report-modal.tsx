"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Download, FileText, Table } from "lucide-react"
import { useToast } from "@/components/ui/toast"

interface ExportReportModalProps {
  trigger?: React.ReactNode
}

export function ExportReportModal({ trigger }: ExportReportModalProps) {
  const [format, setFormat] = useState("pdf")
  const [isOpen, setIsOpen] = useState(false)
  const { showToast } = useToast()

  const handleExport = () => {
    // Simulate file download
    const fileName = `esg-report-${new Date().toISOString().split("T")[0]}.${format}`
    const blob = new Blob([`Mock ${format.toUpperCase()} content`], {
      type: format === "pdf" ? "application/pdf" : "text/csv",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    showToast({
      title: "Report exported successfully!",
      description: `Your ${format.toUpperCase()} report has been downloaded.`,
      variant: "success",
    })

    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-purple-600 hover:bg-purple-700">
            <Download className="h-4 w-4 mr-2" />
            Export ESG Report
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export ESG Report</DialogTitle>
          <DialogDescription>Choose the format for your ESG report export</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <RadioGroup value={format} onValueChange={setFormat}>
            <Card className={`cursor-pointer transition-colors ${format === "pdf" ? "ring-2 ring-purple-500" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="pdf" id="pdf" />
                  <FileText className="h-8 w-8 text-red-500" />
                  <div className="flex-1">
                    <Label htmlFor="pdf" className="cursor-pointer">
                      <div className="font-medium">PDF Report</div>
                      <div className="text-sm text-gray-500">Complete formatted report with charts</div>
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className={`cursor-pointer transition-colors ${format === "csv" ? "ring-2 ring-purple-500" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="csv" id="csv" />
                  <Table className="h-8 w-8 text-green-500" />
                  <div className="flex-1">
                    <Label htmlFor="csv" className="cursor-pointer">
                      <div className="font-medium">CSV Data Export</div>
                      <div className="text-sm text-gray-500">Raw data for further analysis</div>
                    </Label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </RadioGroup>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleExport} className="bg-purple-600 hover:bg-purple-700">
              Export {format.toUpperCase()}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
