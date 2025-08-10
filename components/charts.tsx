import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EmissionsTrendChart() {
  return (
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
  )
}

export function ESGScoreChart() {
  const scores = [
    { label: "Environmental", score: 72, color: "bg-green-500" },
    { label: "Social", score: 85, color: "bg-blue-500" },
    { label: "Governance", score: 78, color: "bg-purple-500" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>ESG Score Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {scores.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="text-sm">{item.label}</span>
                <span className="font-medium">{item.score}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.score}%` }}></div>
              </div>
            </div>
          ))}

          <div className="pt-4 border-t">
            <div className="flex justify-between">
              <span className="font-medium">Overall ESG Score</span>
              <span className="font-bold text-xl text-purple-600">78/100</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
