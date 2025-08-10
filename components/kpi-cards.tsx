import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface EmissionsKPI {
  scope1: number
  scope2: number
  total: number
  target: number
  unit: string
}

interface SocialKPI {
  totalEmployees: number
  genderRatio: { male: number; female: number }
  diversityIndex: number
}

interface EnvironmentalKPI {
  waterUse: number
  energyUse: number
  wasteGenerated: number
}

interface KPICardsProps {
  emissions: EmissionsKPI
  social: SocialKPI
  environmental: EnvironmentalKPI
}

export function KPICards({ emissions, social, environmental }: KPICardsProps) {
  return (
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
                <span className="font-bold text-2xl">{emissions.total}</span>
              </div>
              <div className="text-sm text-gray-500">{emissions.unit}</div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Scope 1</span>
                <span className="font-medium">
                  {emissions.scope1} {emissions.unit}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Scope 2</span>
                <span className="font-medium">
                  {emissions.scope2} {emissions.unit}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress to Target</span>
                <span>{Math.round((emissions.target / emissions.total) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${Math.min((emissions.total / emissions.target) * 100, 100)}%` }}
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
                <span className="font-bold text-2xl">{social.totalEmployees}</span>
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-600 mb-2">Gender Distribution</div>
              <div className="flex space-x-2 mb-2">
                <div className="flex-1 bg-blue-200 rounded-full h-4 relative">
                  <div className="bg-blue-500 h-4 rounded-full" style={{ width: `${social.genderRatio.male}%` }}></div>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span>Male: {social.genderRatio.male}%</span>
                <span>Female: {social.genderRatio.female}%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between">
                <span className="text-sm">Diversity Index</span>
                <span className="font-medium">{social.diversityIndex}</span>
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
                <div className="font-bold">{environmental.waterUse.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Liters</div>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Energy Usage</span>
              <div className="text-right">
                <div className="font-bold">{environmental.energyUse.toLocaleString()}</div>
                <div className="text-sm text-gray-500">kWh</div>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Waste Generated</span>
              <div className="text-right">
                <div className="font-bold">{environmental.wasteGenerated}</div>
                <div className="text-sm text-gray-500">Tonnes</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
