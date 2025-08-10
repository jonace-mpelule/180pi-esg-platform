import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface ValidationError {
  type: string
  message: string
}

interface ValidationResultsProps {
  errors: ValidationError[]
}

export function ValidationResults({ errors }: ValidationResultsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Validation Results</CardTitle>
        <CardDescription>Live validation of your uploaded data</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {errors.map((error, index) => (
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
  )
}
