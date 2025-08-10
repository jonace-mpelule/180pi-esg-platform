"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ReportPreview } from "@/components/report-preview"
import { ExportReportModal } from "@/components/export-report-modal"

export default function PDFReportPage() {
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

  if (!companyName) return <div>Loading...</div>

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">PDF Report</h1>
        <p className="text-gray-600">Preview and download your ESG compliance report</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ReportPreview companyName={companyName} />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Report Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm text-gray-600">Company</Label>
                <p className="font-medium">{companyName}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-600">Report Type</Label>
                <p className="font-medium">Annual ESG Compliance</p>
              </div>
              <div>
                <Label className="text-sm text-gray-600">Reporting Period</Label>
                <p className="font-medium">January - December 2024</p>
              </div>
              <div>
                <Label className="text-sm text-gray-600">Generated</Label>
                <p className="font-medium">{new Date().toLocaleDateString()}</p>
              </div>
              <div>
                <Label className="text-sm text-gray-600">Status</Label>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-green-600">Ready</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Download Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ExportReportModal
                trigger={<Button className="w-full bg-purple-600 hover:bg-purple-700">Download PDF Report</Button>}
              />
              <Button variant="outline" className="w-full bg-transparent">
                Download Data Export
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Share Report Link
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Report History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span>Q4 2024 Report</span>
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Q3 2024 Report</span>
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Q2 2024 Report</span>
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
