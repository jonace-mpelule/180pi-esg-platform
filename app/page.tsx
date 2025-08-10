"use client"

import { SelectItem } from "@/components/ui/select"
import { SelectContent } from "@/components/ui/select"
import { SelectValue } from "@/components/ui/select"
import { SelectTrigger } from "@/components/ui/select"
import { Select } from "@/components/ui/select"
import type React from "react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Leaf } from "lucide-react"
import { BarChart3, Users, Shield } from "lucide-react" // Importing undeclared variables
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    helpOptions: [] as string[],
  })

  const helpOptions = [
    "Track carbon emissions",
    "Monitor employee diversity",
    "Measure energy consumption",
    "Generate compliance reports",
    "Benchmark against industry standards",
    "Automate ESG data collection",
  ]

  const handleHelpOptionChange = (option: string, checked: boolean) => {
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        helpOptions: [...prev.helpOptions, option],
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        helpOptions: prev.helpOptions.filter((item) => item !== option),
      }))
    }
  }

  const { login } = useAuth()

  const handleLogin = () => {
    if (formData.companyName && formData.email) {
      login(formData)
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-purple-600 rounded-full p-3">
              <Leaf className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">180Pi</h1>
          <p className="text-gray-600 mt-2">ESG Reporting Made Simple</p>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome</CardTitle>
            <CardDescription>Get started with your ESG reporting journey</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input
                id="company"
                placeholder="Enter your company name"
                value={formData.companyName}
                onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>

            <div className="space-y-3">
              <Label>How can this platform help you? (Select all that apply)</Label>
              <div className="space-y-2">
                {helpOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.helpOptions.includes(option)}
                      onCheckedChange={(checked) => handleHelpOptionChange(option, checked as boolean)}
                    />
                    <Label htmlFor={option} className="text-sm font-normal">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={handleLogin}
              className="w-full bg-purple-600 hover:bg-purple-700"
              disabled={!formData.companyName || !formData.email}
            >
              Get Started
            </Button>
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-sm text-gray-500">
          <p>Trusted by 500+ SMEs worldwide</p>
        </div>
      </div>
    </div>
  )
}

function Dashboard({ companyName }: { companyName: string }) {
  const [currentPage, setCurrentPage] = useState("dashboard")

  const renderContent = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardContent companyName={companyName} />
      case "upload":
        return <DataUploadPage />
      case "kpi":
        return <KPISummaryPage />
      case "report":
        return <PDFReportPage companyName={companyName} />
      case "settings":
        return <SettingsPage />
      default:
        return <DashboardContent companyName={companyName} />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 overflow-auto">{renderContent()}</main>
    </div>
  )
}

function Sidebar({ currentPage, setCurrentPage }: { currentPage: string; setCurrentPage: (page: string) => void }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "upload", label: "Upload Data", icon: Users },
    { id: "kpi", label: "KPI Summary", icon: BarChart3 },
    { id: "report", label: "PDF Report", icon: Shield },
    { id: "settings", label: "Settings", icon: Users },
  ]

  return (
    <div className="w-64 bg-white shadow-lg">
      <div className="p-6 border-b">
        <div className="flex items-center space-x-3">
          <div className="bg-purple-600 rounded-full p-2">
            <Leaf className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">180Pi</h2>
            <p className="text-sm text-gray-500">ESG Platform</p>
          </div>
        </div>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    currentPage === item.id
                      ? "bg-purple-100 text-purple-700 border-r-2 border-purple-600"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

function DashboardContent({ companyName }: { companyName: string }) {
  const datasets = [
    { name: "Energy Consumption Q4 2024", status: "Validated", date: "2024-01-15", records: 1250 },
    { name: "Employee Demographics", status: "Errors", date: "2024-01-14", records: 450 },
    { name: "Water Usage Data", status: "Report Generated", date: "2024-01-13", records: 890 },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Validated":
        return "text-green-600 bg-green-100"
      case "Errors":
        return "text-red-600 bg-red-100"
      case "Report Generated":
        return "text-blue-600 bg-blue-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {companyName}!</h1>
        <p className="text-gray-600">Here's an overview of your ESG reporting progress</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Datasets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">12</div>
            <p className="text-sm text-gray-500 mt-1">+2 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Validated Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">8,450</div>
            <p className="text-sm text-gray-500 mt-1">94% accuracy rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Reports Generated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">5</div>
            <p className="text-sm text-gray-500 mt-1">Ready for download</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Datasets</CardTitle>
          <CardDescription>Overview of your uploaded datasets and their validation status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {datasets.map((dataset, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{dataset.name}</h3>
                  <p className="text-sm text-gray-500">
                    {dataset.records} records • Uploaded {dataset.date}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(dataset.status)}`}>
                  {dataset.status}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function DataUploadPage() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [columns, setColumns] = useState([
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return "✓"
      case "warning":
        return "⚠"
      case "error":
        return "✗"
      default:
        return "?"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
        return "text-green-600"
      case "warning":
        return "text-yellow-600"
      case "error":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Data</h1>
        <p className="text-gray-600">Upload your operational data files for ESG analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>File Upload</CardTitle>
              <CardDescription>Upload CSV or Excel files containing your operational data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="text-gray-400 mb-4">
                    <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-medium text-gray-900">Drop files here or click to upload</p>
                  <p className="text-sm text-gray-500 mt-2">CSV, Excel files up to 10MB</p>
                </label>
              </div>

              {uploadedFile && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm font-medium text-green-800">✓ {uploadedFile.name} uploaded successfully</p>
                  <p className="text-sm text-green-600">Size: {(uploadedFile.size / 1024).toFixed(1)} KB</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Column Mapping</CardTitle>
              <CardDescription>Confirm how your data columns map to ESG metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {columns.map((column, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-lg ${getStatusColor(column.status)}`}>
                          {getStatusIcon(column.status)}
                        </span>
                        <div>
                          <p className="font-medium text-gray-900">{column.name}</p>
                          <p className="text-sm text-gray-500">{column.detected}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-purple-600">{column.mapped}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Validation Results</CardTitle>
              <CardDescription>Live validation of your uploaded data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {validationErrors.map((error, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-l-4 ${
                      error.type === "error"
                        ? "bg-red-50 border-red-400"
                        : error.type === "warning"
                          ? "bg-yellow-50 border-yellow-400"
                          : "bg-blue-50 border-blue-400"
                    }`}
                  >
                    <p
                      className={`text-sm font-medium ${
                        error.type === "error"
                          ? "text-red-800"
                          : error.type === "warning"
                            ? "text-yellow-800"
                            : "text-blue-800"
                      }`}
                    >
                      {error.message}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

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
    </div>
  )
}

function KPISummaryPage() {
  const kpis = {
    emissions: {
      scope1: 1250,
      scope2: 890,
      total: 2140,
      target: 2000,
      unit: "tCO2e",
    },
    social: {
      totalEmployees: 145,
      genderRatio: { male: 60, female: 40 },
      diversityIndex: 0.72,
    },
    environmental: {
      waterUse: 45600,
      energyUse: 125000,
      wasteGenerated: 12.5,
    },
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">KPI Summary</h1>
        <p className="text-gray-600">Your ESG performance metrics and key indicators</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Carbon Emissions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Total Emissions</span>
                  <span className="font-bold text-2xl">{kpis.emissions.total}</span>
                </div>
                <div className="text-sm text-gray-500">{kpis.emissions.unit}</div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Scope 1</span>
                  <span className="font-medium">
                    {kpis.emissions.scope1} {kpis.emissions.unit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Scope 2</span>
                  <span className="font-medium">
                    {kpis.emissions.scope2} {kpis.emissions.unit}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress to Target</span>
                  <span>{Math.round((kpis.emissions.target / kpis.emissions.total) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${Math.min((kpis.emissions.total / kpis.emissions.target) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Employee Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Total Employees</span>
                  <span className="font-bold text-2xl">{kpis.social.totalEmployees}</span>
                </div>
              </div>

              <div>
                <div className="text-sm text-gray-600 mb-2">Gender Distribution</div>
                <div className="flex space-x-2 mb-2">
                  <div className="flex-1 bg-blue-200 rounded-full h-4 relative">
                    <div
                      className="bg-blue-500 h-4 rounded-full"
                      style={{ width: `${kpis.social.genderRatio.male}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Male: {kpis.social.genderRatio.male}%</span>
                  <span>Female: {kpis.social.genderRatio.female}%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <span className="text-sm">Diversity Index</span>
                  <span className="font-medium">{kpis.social.diversityIndex}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Resource Usage</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Water Usage</span>
                <div className="text-right">
                  <div className="font-bold">{kpis.environmental.waterUse.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">Liters</div>
                </div>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Energy Usage</span>
                <div className="text-right">
                  <div className="font-bold">{kpis.environmental.energyUse.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">kWh</div>
                </div>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Waste Generated</span>
                <div className="text-right">
                  <div className="font-bold">{kpis.environmental.wasteGenerated}</div>
                  <div className="text-sm text-gray-500">Tonnes</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Emissions Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2">
              {[180, 165, 190, 175, 185, 170, 160, 155, 165, 170, 175, 180].map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-purple-500 rounded-t" style={{ height: `${(value / 200) * 100}%` }}></div>
                  <div className="text-xs text-gray-500 mt-2">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][index]}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ESG Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Environmental</span>
                  <span className="font-medium">72/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "72%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Social</span>
                  <span className="font-medium">85/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Governance</span>
                  <span className="font-medium">78/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: "78%" }}></div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex justify-between">
                  <span className="font-medium">Overall ESG Score</span>
                  <span className="font-bold text-xl text-purple-600">78/100</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function PDFReportPage({ companyName }: { companyName: string }) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">PDF Report</h1>
        <p className="text-gray-600">Preview and download your ESG compliance report</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Report Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-white border-2 border-gray-200 rounded-lg p-8 min-h-[600px]">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">ESG Compliance Report</h2>
                  <p className="text-gray-600">{companyName}</p>
                  <p className="text-sm text-gray-500">Reporting Period: January - December 2024</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Executive Summary</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      This report presents {companyName}'s Environmental, Social, and Governance (ESG) performance for
                      the 2024 reporting period. Our overall ESG score of 78/100 reflects our commitment to sustainable
                      business practices and continuous improvement.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Metrics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Total Emissions</div>
                        <div className="text-xl font-bold text-red-600">2,140 tCO2e</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Total Employees</div>
                        <div className="text-xl font-bold text-blue-600">145</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Energy Usage</div>
                        <div className="text-xl font-bold text-green-600">125,000 kWh</div>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Water Usage</div>
                        <div className="text-xl font-bold text-purple-600">45,600 L</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">ESG Score Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Environmental</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "72%" }}></div>
                          </div>
                          <span className="text-sm font-medium">72/100</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Social</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                          <span className="text-sm font-medium">85/100</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Governance</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: "78%" }}></div>
                          </div>
                          <span className="text-sm font-medium">78/100</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t text-center text-xs text-gray-500">
                  Generated by 180Pi ESG Platform • {new Date().toLocaleDateString()}
                </div>
              </div>
            </CardContent>
          </Card>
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
              <Button className="w-full bg-purple-600 hover:bg-purple-700">Download PDF Report</Button>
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

function SettingsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account and platform preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="company-name">Company Name</Label>
              <Input id="company-name" defaultValue="Acme Corporation" />
            </div>
            <div>
              <Label htmlFor="industry">Industry</Label>
              <Select defaultValue="technology">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="employees">Number of Employees</Label>
              <Select defaultValue="100-500">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-50">1-50</SelectItem>
                  <SelectItem value="51-100">51-100</SelectItem>
                  <SelectItem value="100-500">100-500</SelectItem>
                  <SelectItem value="500+">500+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Reporting Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="reporting-frequency">Reporting Frequency</Label>
              <Select defaultValue="quarterly">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Select defaultValue="usd">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD</SelectItem>
                  <SelectItem value="eur">EUR</SelectItem>
                  <SelectItem value="gbp">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="notifications" defaultChecked />
              <Label htmlFor="notifications">Email notifications for report completion</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
