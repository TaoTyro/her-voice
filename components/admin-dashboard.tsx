"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { ArrowLeft, Download, Filter } from "lucide-react"

interface IncidentData {
  id: string
  type: string
  district: string
  date: string
  status: "reported" | "processing" | "resolved"
}

// Mock incident data
const mockIncidents: IncidentData[] = [
  { id: "1", type: "Harassment", district: "Lilongwe", date: "2024-01-15", status: "resolved" },
  { id: "2", type: "Assault", district: "Blantyre", date: "2024-01-14", status: "processing" },
  { id: "3", type: "Threat", district: "Zomba", date: "2024-01-13", status: "resolved" },
  { id: "4", type: "Harassment", district: "Lilongwe", date: "2024-01-12", status: "processing" },
  { id: "5", type: "Assault", district: "Mzuzu", date: "2024-01-11", status: "reported" },
  { id: "6", type: "Threat", district: "Blantyre", date: "2024-01-10", status: "resolved" },
]

export function AdminDashboard({ onBack, onLogout }: { onBack: () => void; onLogout: () => void }) {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)

  const stats = useMemo(() => {
    const filtered = selectedDistrict ? mockIncidents.filter((i) => i.district === selectedDistrict) : mockIncidents

    return {
      totalIncidents: filtered.length,
      resolved: filtered.filter((i) => i.status === "resolved").length,
      processing: filtered.filter((i) => i.status === "processing").length,
      reported: filtered.filter((i) => i.status === "reported").length,
    }
  }, [selectedDistrict])

  const incidentsByType = useMemo(() => {
    const filtered = selectedDistrict ? mockIncidents.filter((i) => i.district === selectedDistrict) : mockIncidents

    const types: { [key: string]: number } = {}
    filtered.forEach((i) => {
      types[i.type] = (types[i.type] || 0) + 1
    })
    return Object.entries(types).map(([name, value]) => ({ name, value }))
  }, [selectedDistrict])

  const incidentsByDistrict = useMemo(() => {
    const districts: { [key: string]: number } = {}
    mockIncidents.forEach((i) => {
      districts[i.district] = (districts[i.district] || 0) + 1
    })
    return Object.entries(districts).map(([name, value]) => ({ name, value }))
  }, [])

  const statusDistribution = useMemo(() => {
    const filtered = selectedDistrict ? mockIncidents.filter((i) => i.district === selectedDistrict) : mockIncidents

    const statuses: { [key: string]: number } = {}
    filtered.forEach((i) => {
      statuses[i.status] = (statuses[i.status] || 0) + 1
    })
    return Object.entries(statuses).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }))
  }, [selectedDistrict])

  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7c7c", "#8dd1e1"]

  return (
    <div className="min-h-screen bg-background p-6 pb-20">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Real-time safety analytics and incident tracking</p>
          </div>
        </div>
        <Button variant="outline" onClick={onLogout} className="bg-transparent">
          Logout
        </Button>
      </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Filters */}
        <Card className="shadow-sm">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={selectedDistrict === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedDistrict(null)}
                >
                  All Districts
                </Button>
                {["Lilongwe", "Blantyre", "Zomba", "Mzuzu"].map((district) => (
                  <Button
                    key={district}
                    variant={selectedDistrict === district ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedDistrict(district)}
                  >
                    {district}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="sm" className="ml-auto bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Total Incidents</p>
                <p className="text-4xl font-bold text-primary">{stats.totalIncidents}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-4xl font-bold text-green-600">{stats.resolved}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Processing</p>
                <p className="text-4xl font-bold text-yellow-600">{stats.processing}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">Reported</p>
                <p className="text-4xl font-bold text-blue-600">{stats.reported}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Incidents by Type</CardTitle>
              <CardDescription>Distribution of reported incident types</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={incidentsByType}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Status Distribution</CardTitle>
              <CardDescription>Current status of all incidents</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-sm lg:col-span-2">
            <CardHeader>
              <CardTitle>Incidents by District</CardTitle>
              <CardDescription>Geographic distribution of incidents</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={incidentsByDistrict}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#8884d8" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Incidents Table */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Recent Incidents</CardTitle>
            <CardDescription>Latest reports submitted</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Type</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">District</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedDistrict
                    ? mockIncidents.filter((i) => i.district === selectedDistrict)
                    : mockIncidents
                  ).map((incident) => (
                    <tr key={incident.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4">{incident.type}</td>
                      <td className="py-3 px-4">{incident.district}</td>
                      <td className="py-3 px-4">{incident.date}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            incident.status === "resolved"
                              ? "bg-green-100 text-green-800"
                              : incident.status === "processing"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
