"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HelpCircle, Plus, AlertCircle, Clock, CheckCircle2 } from "lucide-react"

const tickets = [
  {
    id: "TKT-001",
    title: "AC Ruang 301 Tidak Dingin",
    category: "Perbaikan",
    priority: "High",
    status: "Open",
    reporter: "Ahmad Fauzi",
    date: "2024-11-26",
    time: "09:30",
  },
  {
    id: "TKT-002",
    title: "Printer Macet",
    category: "Perbaikan",
    priority: "Medium",
    status: "In Progress",
    reporter: "Siti Nurhaliza",
    date: "2024-11-25",
    time: "14:20",
  },
  {
    id: "TKT-003",
    title: "Request Lampu Tambahan",
    category: "Request",
    priority: "Low",
    status: "Open",
    reporter: "Budi Santoso",
    date: "2024-11-26",
    time: "11:15",
  },
  {
    id: "TKT-004",
    title: "Kebocoran Air di Toilet Lt. 2",
    category: "Perbaikan",
    priority: "High",
    status: "In Progress",
    reporter: "Dewi Lestari",
    date: "2024-11-24",
    time: "08:45",
  },
  {
    id: "TKT-005",
    title: "Pintu Meeting Room Rusak",
    category: "Perbaikan",
    priority: "Medium",
    status: "Resolved",
    reporter: "Eko Prasetyo",
    date: "2024-11-23",
    time: "13:00",
  },
]

export default function HelpdeskPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Helpdesk GA</h1>
            <p className="text-muted-foreground">Kelola laporan dan permintaan bantuan</p>
          </div>
          <Button className="sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Buat Ticket
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Tickets</CardTitle>
              <HelpCircle className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">127</div>
              <p className="text-xs text-muted-foreground mt-1">Semua waktu</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Open</CardTitle>
              <AlertCircle className="h-5 w-5 text-chart-5" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">Belum ditangani</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
              <Clock className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Sedang dikerjakan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Resolved</CardTitle>
              <CheckCircle2 className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">107</div>
              <p className="text-xs text-muted-foreground mt-1">Selesai</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Ticket</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-medium">{ticket.title}</p>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground flex-wrap">
                          <span>{ticket.id}</span>
                          <span>•</span>
                          <span>{ticket.reporter}</span>
                          <span>•</span>
                          <span>
                            {ticket.date} {ticket.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline">{ticket.category}</Badge>
                    <Badge
                      variant={
                        ticket.priority === "High"
                          ? "destructive"
                          : ticket.priority === "Medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {ticket.priority}
                    </Badge>
                    <Badge
                      variant={
                        ticket.status === "Resolved"
                          ? "secondary"
                          : ticket.status === "In Progress"
                            ? "default"
                            : "outline"
                      }
                    >
                      {ticket.status}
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
