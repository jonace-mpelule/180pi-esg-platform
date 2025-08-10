import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Dataset {
  name: string
  status: string
  date: string
  records: number
}

interface DatasetListProps {
  datasets: Dataset[]
}

export function DatasetList({ datasets }: DatasetListProps) {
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
  )
}
