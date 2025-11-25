"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Wrench, CheckCircle2, Clock } from "lucide-react"

const maintenanceSchedule = [
  {
    id: "MNT-001",
    asset: "AC Split - Meeting Room A",
    type: "Rutin",
    date: "2024-12-05",
    status: "Scheduled",
    priority: "Medium",
  },
  {
    id: "MNT-002",
    asset: "Printer HP LaserJet",
    type: "Perbaikan",
    date: "2024-11-28",
    status: "In Progress",
    priority: "High",
  },
  {
    id: "MNT-003",
    asset: "Kendaraan - Toyota Avanza",
    type: "Service",
    date: "2024-12-15",
    status: "Scheduled",
    priority: "Medium",
  },
  {
    id: "MNT-004",
    asset: "Lift Gedung Utama",
    type: "Inspeksi",
    date: "2024-11-30",
    status: "Completed",
    priority: "High",
  },
  { id: "MNT-005", asset: "Genset", type: "Rutin", date: "2024-12-20", status: "Scheduled", priority: "High" },
  {
    id: "MNT-006",
    asset: "AC Central - Lantai 3",
    type: "Service",
    date: "2024-12-10",
    status: "Scheduled",
    priority: "Medium",
  },
]

export default function MaintenancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Jadwal Maintenance</h1>
            <p className="text-muted-foreground">Kelola jadwal perawatan aset dan fasilitas</p>
          </div>
          <Button className="sm:w-auto">
            <Calendar className="mr-2 h-4 w-4" />
            Tambah Jadwal
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Maintenance</CardTitle>
              <Wrench className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">45</div>
              <p className="text-xs text-muted-foreground mt-1">Bulan ini</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled</CardTitle>
              <Clock className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Dijadwalkan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
              <Wrench className="h-5 w-5 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
              <p className="text-xs text-muted-foreground mt-1">Sedang berlangsung</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
              <CheckCircle2 className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">28</div>
              <p className="text-xs text-muted-foreground mt-1">Selesai</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Jadwal Maintenance Mendatang</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {maintenanceSchedule.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-border"
                >
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <Wrench className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">{item.asset}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.type} • {item.id}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {item.date}
                    </div>
                    <Badge
                      variant={
                        item.priority === "High" ? "destructive" : item.priority === "Medium" ? "default" : "secondary"
                      }
                    >
                      {item.priority}
                    </Badge>
                    <Badge
                      variant={
                        item.status === "Completed"
                          ? "secondary"
                          : item.status === "In Progress"
                            ? "default"
                            : "outline"
                      }
                    >
                      {item.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      Detail
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
