"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  companyName: string
  email: string
  helpOptions: string[]
  country?: string
  sector?: string
  employees?: string
  sustainabilityGoals?: string[]
}

interface AuthContextType {
  user: User | null
  login: (userData: User) => void
  logout: () => void
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("180pi-user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const login = (userData: User) => {
    setUser(userData)
    localStorage.setItem("180pi-user", JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("180pi-user")
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      localStorage.setItem("180pi-user", JSON.stringify(updatedUser))
    }
  }

  return <AuthContext.Provider value={{ user, login, logout, updateUser }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
