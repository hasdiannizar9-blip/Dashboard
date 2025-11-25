"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Car, DoorOpen, Archive, Package, Wrench, FileText } from "lucide-react"

const requestTypes = [
  {
    title: "Request Kendaraan",
    description: "Ajukan permintaan penggunaan kendaraan kantor",
    icon: Car,
    color: "text-chart-1",
  },
  {
    title: "Booking Ruangan",
    description: "Pesan ruang meeting untuk acara atau pertemuan",
    icon: DoorOpen,
    color: "text-chart-2",
  },
  {
    title: "Request ATK",
    description: "Minta alat tulis kantor dan perlengkapan lainnya",
    icon: Archive,
    color: "text-chart-3",
  },
  {
    title: "Pemindahan Barang",
    description: "Ajukan permintaan pemindahan aset atau barang",
    icon: Package,
    color: "text-chart-4",
  },
  {
    title: "Perbaikan & Maintenance",
    description: "Laporkan kerusakan atau ajukan perbaikan",
    icon: Wrench,
    color: "text-chart-5",
  },
  {
    title: "Request Lainnya",
    description: "Permintaan khusus untuk kebutuhan GA lainnya",
    icon: FileText,
    color: "text-chart-1",
  },
]

const recentRequests = [
  {
    id: "REQ-001",
    type: "Kendaraan",
    description: "Toyota Avanza untuk kunjungan client",
    status: "Approved",
    date: "2024-11-26",
  },
  { id: "REQ-002", type: "ATK", description: "Kertas A4, Spidol, Pulpen", status: "Pending", date: "2024-11-26" },
  {
    id: "REQ-003",
    type: "Ruangan",
    description: "Meeting Room A - Client Presentation",
    status: "Approved",
    date: "2024-11-25",
  },
  {
    id: "REQ-004",
    type: "Perbaikan",
    description: "AC Ruang 301 tidak dingin",
    status: "In Progress",
    date: "2024-11-25",
  },
]

export default function RequestPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Request Form GA</h1>
          <p className="text-muted-foreground">Ajukan berbagai permintaan kebutuhan operasional</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {requestTypes.map((request, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-muted">
                    <request.icon className={`h-6 w-6 ${request.color}`} />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{request.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="mb-4">{request.description}</CardDescription>
                <Button className="w-full">Buat Request</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Request Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-border"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-medium">{req.id}</span>
                      <span className="text-sm px-2 py-1 rounded-md bg-muted text-muted-foreground">{req.type}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{req.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">{req.date}</span>
                    <span
                      className={`text-sm font-medium px-3 py-1 rounded-full ${
                        req.status === "Approved"
                          ? "bg-chart-3/10 text-chart-3"
                          : req.status === "Pending"
                            ? "bg-chart-2/10 text-chart-2"
                            : "bg-chart-4/10 text-chart-4"
                      }`}
                    >
                      {req.status}
                    </span>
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
