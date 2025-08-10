"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Building, Edit, Save, X } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function CompanyProfileSidebar() {
  const { user, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    companyName: user?.companyName || "",
    country: user?.country || "United States",
    sector: user?.sector || "Technology",
    employees: user?.employees || "100-500",
    sustainabilityGoals: user?.sustainabilityGoals || [],
  })

  const sustainabilityGoals = [
    "Net Zero by 2030",
    "50% Renewable Energy",
    "Zero Waste to Landfill",
    "Gender Pay Equity",
    "Carbon Neutral Operations",
  ]

  const handleSave = () => {
    updateUser(formData)
    setIsEditing(false)
  }

  const handleGoalChange = (goal: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      sustainabilityGoals: checked
        ? [...prev.sustainabilityGoals, goal]
        : prev.sustainabilityGoals.filter((g) => g !== goal),
    }))
  }

  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Building className="h-5 w-5" />
            <span>Company Profile</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => (isEditing ? setIsEditing(false) : setIsEditing(true))}>
            {isEditing ? <X className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isEditing ? (
          <>
            <div>
              <Label htmlFor="company-name">Company Name</Label>
              <Input
                id="company-name"
                value={formData.companyName}
                onChange={(e) => setFormData((prev) => ({ ...prev, companyName: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => setFormData((prev) => ({ ...prev, country: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="sector">Sector</Label>
              <Input
                id="sector"
                value={formData.sector}
                onChange={(e) => setFormData((prev) => ({ ...prev, sector: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="employees">Employees</Label>
              <Input
                id="employees"
                value={formData.employees}
                onChange={(e) => setFormData((prev) => ({ ...prev, employees: e.target.value }))}
              />
            </div>
            <div>
              <Label>Sustainability Goals</Label>
              <div className="space-y-2 mt-2">
                {sustainabilityGoals.map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal}
                      checked={formData.sustainabilityGoals.includes(goal)}
                      onCheckedChange={(checked) => handleGoalChange(goal, checked as boolean)}
                    />
                    <Label htmlFor={goal} className="text-sm">
                      {goal}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <Button onClick={handleSave} className="w-full bg-purple-600 hover:bg-purple-700">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </>
        ) : (
          <>
            <div>
              <Label className="text-sm text-gray-600">Company</Label>
              <p className="font-medium">{formData.companyName}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Country</Label>
              <p className="font-medium">{formData.country}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Sector</Label>
              <p className="font-medium">{formData.sector}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Employees</Label>
              <p className="font-medium">{formData.employees}</p>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Sustainability Goals</Label>
              <div className="flex flex-wrap gap-1 mt-2">
                {formData.sustainabilityGoals.map((goal) => (
                  <Badge key={goal} variant="outline" className="text-xs">
                    {goal}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
