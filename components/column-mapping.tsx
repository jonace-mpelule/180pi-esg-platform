import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Column {
  name: string
  detected: string
  mapped: string
  status: string
}

interface ColumnMappingProps {
  columns: Column[]
}

export function ColumnMapping({ columns }: ColumnMappingProps) {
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
                  <span className={`text-lg ${getStatusColor(column.status)}`}>{getStatusIcon(column.status)}</span>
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
  )
}
