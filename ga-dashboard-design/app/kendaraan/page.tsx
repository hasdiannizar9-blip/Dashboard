"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Car, Calendar, Plus } from "lucide-react"

const vehicles = [
  {
    id: "VEH-001",
    name: "Toyota Avanza",
    plate: "B 1234 XYZ",
    status: "Available",
    driver: "-",
    nextService: "2024-12-15",
  },
  {
    id: "VEH-002",
    name: "Honda Civic",
    plate: "B 5678 ABC",
    status: "In Use",
    driver: "Joko Widodo",
    nextService: "2025-01-20",
  },
  {
    id: "VEH-003",
    name: "Mitsubishi Xpander",
    plate: "B 9012 DEF",
    status: "Available",
    driver: "-",
    nextService: "2024-12-28",
  },
  {
    id: "VEH-004",
    name: "Toyota Innova",
    plate: "B 3456 GHI",
    status: "In Service",
    driver: "-",
    nextService: "2024-11-30",
  },
  {
    id: "VEH-005",
    name: "Daihatsu Xenia",
    plate: "B 7890 JKL",
    status: "In Use",
    driver: "Andi Wijaya",
    nextService: "2025-02-10",
  },
  {
    id: "VEH-006",
    name: "Suzuki Ertiga",
    plate: "B 2468 MNO",
    status: "Available",
    driver: "-",
    nextService: "2024-12-05",
  },
]

export default function KendaraanPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Kendaraan Kantor</h1>
            <p className="text-muted-foreground">Kelola dan pantau kendaraan operasional</p>
          </div>
          <div className="flex gap-2">
            <Button className="sm:w-auto">
              <Plus className="mr-2 h-4 w-4" />
              Request Kendaraan
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Kendaraan</CardTitle>
              <Car className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">28</div>
              <p className="text-xs text-muted-foreground mt-1">Unit kendaraan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Tersedia</CardTitle>
              <Car className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">15</div>
              <p className="text-xs text-muted-foreground mt-1">Siap digunakan</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Sedang Digunakan</CardTitle>
              <Car className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">11</div>
              <p className="text-xs text-muted-foreground mt-1">Dalam perjalanan</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <Card key={vehicle.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{vehicle.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{vehicle.plate}</p>
                  </div>
                  <Badge
                    variant={
                      vehicle.status === "Available"
                        ? "secondary"
                        : vehicle.status === "In Use"
                          ? "default"
                          : "destructive"
                    }
                  >
                    {vehicle.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Supir</span>
                    <span className="font-medium">{vehicle.driver}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Service Berikutnya</span>
                    <span className="font-medium flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {vehicle.nextService}
                    </span>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  Lihat Detail
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
