import { EmissionsTrendChart, ESGScoreChart } from "@/components/charts"
import { ExportReportModal } from "@/components/export-report-modal"
import { ESGCategories } from "@/components/esg-categories"

export default function KPISummaryPage() {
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
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">KPI Summary</h1>
          <p className="text-gray-600">Your ESG performance metrics and key indicators</p>
        </div>
        <ExportReportModal />
      </div>

      <ESGCategories />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmissionsTrendChart />
        <ESGScoreChart />
      </div>
    </div>
  )
}
