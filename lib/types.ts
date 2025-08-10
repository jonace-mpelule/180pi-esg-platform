export interface Dataset {
  name: string
  status: "Validated" | "Errors" | "Report Generated" | "Processing"
  date: string
  records: number
  id: string
}

export interface ValidationError {
  type: "error" | "warning" | "info"
  message: string
  rowIndex?: number
  column?: string
}

export interface Column {
  name: string
  detected: string
  mapped: string
  status: "valid" | "warning" | "error"
}

export interface KPIData {
  emissions: {
    scope1: number
    scope2: number
    total: number
    target: number
    unit: string
  }
  social: {
    totalEmployees: number
    genderRatio: { male: number; female: number }
    diversityIndex: number
  }
  environmental: {
    waterUse: number
    energyUse: number
    wasteGenerated: number
  }
}

export interface ReportBranding {
  logo?: string
  primaryColor: string
  title: string
  customMessage: string
}
