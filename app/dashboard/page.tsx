"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import Link from "next/link"
import { Shield, FileText, AlertTriangle, MapPinIcon, ArrowLeft } from "lucide-react"
import { auth } from "@/firebase"; 
import { useRouter } from "next/navigation";


interface Incident {
  caseNumber: string
  type: string
  location: string
  description: string
  date: string
  time: string
  district: string
  mediaCount: number
  timestamp: string
}

interface LocationData {
  name: string
  incidents: number
}

export default function AdminDashboard() {
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [districtStats, setDistrictStats] = useState<LocationData[]>([])
  const router = useRouter();

  useEffect(() => {
    // Load incidents from localStorage
    const saved = localStorage.getItem("incidents")
    if (saved) {
      try {
        const parsedIncidents = JSON.parse(saved)
        setIncidents(parsedIncidents)

        // Calculate district statistics
        const stats = parsedIncidents.reduce(
          (acc: { [key: string]: number }, incident: Incident) => {
            acc[incident.district] = (acc[incident.district] || 0) + 1
            return acc
          },
          {} as { [key: string]: number },
        )

        const chartData = Object.entries(stats).map(([district, count]) => ({
          name: district.charAt(0).toUpperCase() + district.slice(1),
          incidents: count as number,
        }))

        setDistrictStats(chartData)
      } catch (e) {
        console.error("Failed to load incidents:", e)
      }
    }
  }, [])

  const totalIncidents = incidents.length
  const incidentsToday = incidents.filter((i) => {
    const today = new Date().toISOString().split("T")[0]
    return i.date === today
  }).length

  const highPriorityIncidents = incidents.filter((i) =>
    ["assault", "threat", "harassment"].some((type) => i.type.toLowerCase().includes(type)),
  ).length

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-sm">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">Her SafePlace Admin</h1>
                <p className="text-xs text-muted-foreground">Incident Management & Analytics</p>
              </div>
            </div>
            
              <Button 
              variant="outline" className="bg-transparent"
                      size="sm"
                      onClick={async () => {
                        await auth.signOut();
                        router.replace("/");
                      }}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to App
              </Button >
          
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalIncidents}</div>
              <p className="text-xs text-muted-foreground">Reports submitted</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Reports</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{incidentsToday}</div>
              <p className="text-xs text-muted-foreground">Reported today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Priority</CardTitle>
              <MapPinIcon className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{highPriorityIncidents}</div>
              <p className="text-xs text-muted-foreground">Assault/Threat cases</p>
            </CardContent>
          </Card>
        </div>

        {/* District Statistics Chart */}
        {districtStats.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Incidents by District</CardTitle>
              <CardDescription>Geographic distribution of reported incidents across Malawi</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={districtStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="incidents" fill="hsl(var(--color-primary))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Recent Incidents */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Incident Reports</CardTitle>
            <CardDescription>Latest reports from users</CardDescription>
          </CardHeader>
          <CardContent>
            {incidents.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No incidents reported yet</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {incidents
                  .slice()
                  .reverse()
                  .map((incident) => (
                    <div
                      key={incident.caseNumber}
                      className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-foreground">Case #{incident.caseNumber}</h3>
                          <p className="text-sm text-muted-foreground">
                            {new Date(incident.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            ["assault", "threat"].some((t) => incident.type.toLowerCase().includes(t))
                              ? "bg-destructive/10 text-destructive"
                              : "bg-primary/10 text-primary"
                          }`}
                        >
                          {incident.type}
                        </span>
                      </div>
                      <p className="text-sm text-foreground mb-2">{incident.description.substring(0, 150)}...</p>
                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPinIcon className="h-3 w-3" />
                          {incident.district.charAt(0).toUpperCase() + incident.district.slice(1)}
                        </div>
                        <div>
                          {incident.date} at {incident.time}
                        </div>
                        <div>{incident.mediaCount} attachments</div>
                        <div className="text-xs">{incident.location}</div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
