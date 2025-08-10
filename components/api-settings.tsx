"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Copy, RefreshCw, Eye, EyeOff } from "lucide-react"
import { useToast } from "@/components/ui/toast"

export function APISettings() {
  const [apiKey] = useState("180pi_sk_1234567890abcdef1234567890abcdef")
  const [showKey, setShowKey] = useState(false)
  const { showToast } = useToast()

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey)
    showToast({
      title: "API Key Copied",
      description: "API key has been copied to clipboard",
      variant: "success",
    })
  }

  const regenerateKey = () => {
    showToast({
      title: "API Key Regenerated",
      description: "A new API key has been generated. Update your applications.",
      variant: "success",
    })
  }

  const sampleRequest = `curl -X POST https://api.180pi.com/v1/datasets \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Energy Consumption Q1 2024",
    "type": "energy",
    "data": [
      {
        "date": "2024-01-01",
        "energy_kwh": 1250,
        "employees": 45,
        "water_liters": 890
      }
    ]
  }'`

  const sampleResponse = `{
  "id": "ds_1234567890",
  "name": "Energy Consumption Q1 2024",
  "status": "processing",
  "records_count": 1,
  "validation_status": "pending",
  "created_at": "2024-01-15T10:30:00Z",
  "webhook_url": null
}`

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Access</CardTitle>
        <CardDescription>Integrate 180Pi with your existing systems using our REST API</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="rate-limits">Rate Limits</TabsTrigger>
            <TabsTrigger value="regenerate">Regenerate Key</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="space-y-4">
              <div>
                <Label htmlFor="api-key">API Key</Label>
                <div className="flex space-x-2 mt-1">
                  <Input
                    id="api-key"
                    type={showKey ? "text" : "password"}
                    value={apiKey}
                    readOnly
                    className="font-mono"
                  />
                  <Button variant="outline" size="icon" onClick={() => setShowKey(!showKey)}>
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button variant="outline" size="icon" onClick={copyApiKey}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">Sample Request</Label>
                  <div className="mt-2 p-3 bg-gray-900 text-green-400 rounded-lg text-xs font-mono overflow-x-auto">
                    <pre>{sampleRequest}</pre>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">Sample Response</Label>
                  <div className="mt-2 p-3 bg-gray-900 text-blue-400 rounded-lg text-xs font-mono overflow-x-auto">
                    <pre>{sampleResponse}</pre>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="rate-limits" className="space-y-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-purple-600">1,000</div>
                    <div className="text-sm text-gray-600">Requests per hour</div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: "35%" }}></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">350 / 1,000 used</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-green-600">50 MB</div>
                    <div className="text-sm text-gray-600">Max file size</div>
                    <div className="mt-2">
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        No limits reached
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Rate Limit Headers</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>
                    <code className="bg-gray-100 px-1 rounded">X-RateLimit-Limit</code>: Maximum requests per hour
                  </div>
                  <div>
                    <code className="bg-gray-100 px-1 rounded">X-RateLimit-Remaining</code>: Remaining requests
                  </div>
                  <div>
                    <code className="bg-gray-100 px-1 rounded">X-RateLimit-Reset</code>: Reset time (Unix timestamp)
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="regenerate" className="space-y-4">
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start space-x-3">
                  <RefreshCw className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-800">Regenerate API Key</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      This will invalidate your current API key. Make sure to update all applications using the current
                      key.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-regenerate">Type "REGENERATE" to confirm</Label>
                <Input id="confirm-regenerate" placeholder="Type REGENERATE to confirm" />
              </div>

              <Button onClick={regenerateKey} className="bg-red-600 hover:bg-red-700">
                <RefreshCw className="h-4 w-4 mr-2" />
                Regenerate API Key
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
