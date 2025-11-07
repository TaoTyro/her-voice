"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminDashboard } from "@/components/admin-dashboard"

export default function AdminDashboardPage() {
  const router = useRouter()
  const [adminEmail, setAdminEmail] = useState("")

  useEffect(() => {
    const isAdminLoggedIn = localStorage.getItem("isAdminLoggedIn")
    const storedAdminEmail = localStorage.getItem("adminEmail")

    if (!isAdminLoggedIn) {
      router.push("/admin/login")
      return
    }

    setAdminEmail(storedAdminEmail || "Admin")
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  return <AdminDashboard onBack={() => router.push("/dashboard")} onLogout={handleLogout} />
}
