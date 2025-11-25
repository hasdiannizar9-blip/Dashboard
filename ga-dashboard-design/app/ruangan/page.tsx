"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DoorOpen, Users, Calendar } from "lucide-react"

const rooms = [
  {
    id: "ROOM-001",
    name: "Meeting Room A",
    capacity: 10,
    status: "Available",
    currentBooking: null,
    nextBooking: "14:00 - 16:00",
  },
  {
    id: "ROOM-002",
    name: "Meeting Room B",
    capacity: 8,
    status: "In Use",
    currentBooking: "09:00 - 12:00 - Team Sync",
    nextBooking: "15:00 - 17:00",
  },
  {
    id: "ROOM-003",
    name: "Conference Hall",
    capacity: 50,
    status: "Available",
    currentBooking: null,
    nextBooking: "-",
  },
  {
    id: "ROOM-004",
    name: "Training Room",
    capacity: 30,
    status: "In Use",
    currentBooking: "10:00 - 16:00 - Training Session",
    nextBooking: "-",
  },
  {
    id: "ROOM-005",
    name: "Meeting Room C",
    capacity: 6,
    status: "Available",
    currentBooking: null,
    nextBooking: "11:00 - 12:00",
  },
  {
    id: "ROOM-006",
    name: "Executive Room",
    capacity: 12,
    status: "Available",
    currentBooking: null,
    nextBooking: "13:00 - 14:00",
  },
]

export default function RuanganPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Ruangan Meeting</h1>
            <p className="text-muted-foreground">Kelola booking dan ketersediaan ruangan</p>
          </div>
          <Button className="sm:w-auto">
            <Calendar className="mr-2 h-4 w-4" />
            Booking Ruangan
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Ruangan</CardTitle>
              <DoorOpen className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Tersedia</CardTitle>
              <DoorOpen className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Sedang Digunakan</CardTitle>
              <DoorOpen className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">4</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Booking Hari Ini</CardTitle>
              <Calendar className="h-5 w-5 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">15</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <Card key={room.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{room.name}</CardTitle>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Users className="h-3 w-3" />
                      Kapasitas {room.capacity} orang
                    </p>
                  </div>
                  <Badge variant={room.status === "Available" ? "secondary" : "default"}>{room.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {room.currentBooking && (
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-xs text-muted-foreground mb-1">Sedang berlangsung</p>
                      <p className="text-sm font-medium">{room.currentBooking}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-muted-foreground">Booking berikutnya</p>
                    <p className="text-sm font-medium">{room.nextBooking}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                    Lihat Jadwal
                  </Button>
                  <Button className="flex-1" size="sm" disabled={room.status === "In Use"}>
                    Booking
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
