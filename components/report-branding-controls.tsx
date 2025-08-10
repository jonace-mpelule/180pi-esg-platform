"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Palette } from "lucide-react"
import type { ReportBranding } from "@/lib/types"

interface ReportBrandingControlsProps {
  branding: ReportBranding
  onBrandingChange: (branding: ReportBranding) => void
}

const colorThemes = [
  { name: "Purple", value: "#7c3aed", class: "bg-purple-600" },
  { name: "Blue", value: "#2563eb", class: "bg-blue-600" },
  { name: "Green", value: "#059669", class: "bg-green-600" },
  { name: "Orange", value: "#ea580c", class: "bg-orange-600" },
  { name: "Red", value: "#dc2626", class: "bg-red-600" },
]

export function ReportBrandingControls({ branding, onBrandingChange }: ReportBrandingControlsProps) {
  const [logoFile, setLogoFile] = useState<File | null>(null)

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        onBrandingChange({
          ...branding,
          logo: e.target?.result as string,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Palette className="h-5 w-5" />
          <span>Report Branding</span>
        </CardTitle>
        <CardDescription>Customize the appearance of your ESG reports</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="logo-upload">Company Logo</Label>
          <div className="mt-2">
            <input id="logo-upload" type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            <Button
              variant="outline"
              onClick={() => document.getElementById("logo-upload")?.click()}
              className="w-full"
            >
              <Upload className="h-4 w-4 mr-2" />
              {logoFile ? `Selected: ${logoFile.name}` : "Upload Logo"}
            </Button>
          </div>
        </div>

        <div>
          <Label>Primary Color Theme</Label>
          <div className="grid grid-cols-5 gap-2 mt-2">
            {colorThemes.map((theme) => (
              <button
                key={theme.name}
                onClick={() => onBrandingChange({ ...branding, primaryColor: theme.value })}
                className={`w-12 h-12 rounded-lg ${theme.class} ${
                  branding.primaryColor === theme.value ? "ring-2 ring-offset-2 ring-gray-400" : ""
                }`}
                title={theme.name}
              />
            ))}
          </div>
        </div>

        <div>
          <Label htmlFor="report-title">Report Title</Label>
          <Input
            id="report-title"
            value={branding.title}
            onChange={(e) => onBrandingChange({ ...branding, title: e.target.value })}
            placeholder="ESG Compliance Report"
          />
        </div>

        <div>
          <Label htmlFor="custom-message">Custom Message</Label>
          <Textarea
            id="custom-message"
            value={branding.customMessage}
            onChange={(e) => onBrandingChange({ ...branding, customMessage: e.target.value })}
            placeholder="Add a custom message to appear at the top of your report..."
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  )
}
