"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { UserCircle, Phone } from "lucide-react"

const drivers = [
  {
    id: "DRV-001",
    name: "Joko Widodo",
    phone: "081234567890",
    status: "On Duty",
    vehicle: "Toyota Avanza (B 1234 XYZ)",
    route: "Jakarta - Bandung",
  },
  { id: "DRV-002", name: "Andi Wijaya", phone: "081234567891", status: "Standby", vehicle: "-", route: "-" },
  {
    id: "DRV-003",
    name: "Rudi Hartono",
    phone: "081234567892",
    status: "On Duty",
    vehicle: "Honda Civic (B 5678 ABC)",
    route: "Jakarta - Bogor",
  },
  { id: "DRV-004", name: "Bambang Susilo", phone: "081234567893", status: "Off Duty", vehicle: "-", route: "-" },
  { id: "DRV-005", name: "Agus Salim", phone: "081234567894", status: "Standby", vehicle: "-", route: "-" },
  {
    id: "DRV-006",
    name: "Dedi Kusuma",
    phone: "081234567895",
    status: "On Duty",
    vehicle: "Mitsubishi Xpander (B 9012 DEF)",
    route: "Jakarta - Tangerang",
  },
]

export default function SupirPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Supir Kantor</h1>
          <p className="text-muted-foreground">Pantau status dan jadwal supir operasional</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Supir</CardTitle>
              <UserCircle className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">15</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">On Duty</CardTitle>
              <UserCircle className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Standby</CardTitle>
              <UserCircle className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Off Duty</CardTitle>
              <UserCircle className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {drivers.map((driver) => (
            <Card key={driver.id}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {driver.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{driver.name}</CardTitle>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {driver.phone}
                    </p>
                  </div>
                  <Badge
                    variant={
                      driver.status === "On Duty" ? "default" : driver.status === "Standby" ? "secondary" : "outline"
                    }
                  >
                    {driver.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Kendaraan</p>
                    <p className="text-sm font-medium">{driver.vehicle}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Rute</p>
                    <p className="text-sm font-medium">{driver.route}</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  Lihat Jadwal
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
