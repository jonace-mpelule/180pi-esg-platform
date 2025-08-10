"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ToastProps {
  title?: string
  description?: string
  variant?: "default" | "success" | "error" | "warning"
  onClose?: () => void
}

export function Toast({ title, description, variant = "default", onClose }: ToastProps) {
  const [isVisible, setIsVisible] = React.useState(true)

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      onClose?.()
    }, 5000)

    return () => clearTimeout(timer)
  }, [onClose])

  if (!isVisible) return null

  return (
    <div
      className={cn("fixed top-4 right-4 z-50 w-full max-w-sm rounded-lg border p-4 shadow-lg", {
        "bg-white border-gray-200": variant === "default",
        "bg-green-50 border-green-200": variant === "success",
        "bg-red-50 border-red-200": variant === "error",
        "bg-yellow-50 border-yellow-200": variant === "warning",
      })}
    >
      <div className="flex items-start">
        <div className="flex-1">
          {title && (
            <div
              className={cn("text-sm font-medium", {
                "text-gray-900": variant === "default",
                "text-green-800": variant === "success",
                "text-red-800": variant === "error",
                "text-yellow-800": variant === "warning",
              })}
            >
              {title}
            </div>
          )}
          {description && (
            <div
              className={cn("text-sm", {
                "text-gray-600": variant === "default",
                "text-green-600": variant === "success",
                "text-red-600": variant === "error",
                "text-yellow-600": variant === "warning",
              })}
            >
              {description}
            </div>
          )}
        </div>
        <button
          onClick={() => {
            setIsVisible(false)
            onClose?.()
          }}
          className="ml-4 text-gray-400 hover:text-gray-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

// Toast context and hook
interface ToastContextType {
  showToast: (toast: Omit<ToastProps, "onClose">) => void
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<(ToastProps & { id: string })[]>([])

  const showToast = (toast: Omit<ToastProps, "onClose">) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [...prev, { ...toast, id }])
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
      ))}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = React.useContext(ToastContext)
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}
