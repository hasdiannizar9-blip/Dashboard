"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts"

const monthlyAssetData = [
  { month: "Jan", aset: 1180, kerusakan: 12 },
  { month: "Feb", aset: 1195, kerusakan: 8 },
  { month: "Mar", aset: 1210, kerusakan: 15 },
  { month: "Apr", aset: 1220, kerusakan: 10 },
  { month: "Mei", aset: 1235, kerusakan: 9 },
  { month: "Jun", aset: 1247, kerusakan: 7 },
]

const vehicleUsageData = [
  { name: "Minggu 1", usage: 85 },
  { name: "Minggu 2", usage: 92 },
  { name: "Minggu 3", usage: 78 },
  { name: "Minggu 4", usage: 88 },
]

const requestCategoryData = [
  { name: "Kendaraan", value: 145 },
  { name: "ATK", value: 234 },
  { name: "Ruangan", value: 189 },
  { name: "Perbaikan", value: 98 },
  { name: "Lainnya", value: 67 },
]

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

export default function LaporanPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Laporan & Analitik</h1>
          <p className="text-muted-foreground">Visualisasi data dan statistik operasional GA</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Request</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">733</div>
              <p className="text-xs text-muted-foreground mt-1">+12% dari bulan lalu</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Kerusakan Aset</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">61</div>
              <p className="text-xs text-muted-foreground mt-1">-8% dari bulan lalu</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Penggunaan Kendaraan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">86%</div>
              <p className="text-xs text-muted-foreground mt-1">Tingkat utilitas</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Booking Ruangan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">189</div>
              <p className="text-xs text-muted-foreground mt-1">Bulan ini</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Pertumbuhan Aset & Kerusakan</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyAssetData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="aset" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Total Aset" />
                  <Line
                    type="monotone"
                    dataKey="kerusakan"
                    stroke="hsl(var(--chart-5))"
                    strokeWidth={2}
                    name="Kerusakan"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Penggunaan Kendaraan Bulanan</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={vehicleUsageData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="usage" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kategori Request</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={requestCategoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {requestCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top 5 Request Terbanyak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { item: "Kertas A4", count: 89, trend: "+15%" },
                  { item: "Request Kendaraan", count: 67, trend: "+8%" },
                  { item: "Booking Meeting Room A", count: 54, trend: "+22%" },
                  { item: "Perbaikan AC", count: 43, trend: "-5%" },
                  { item: "Tinta Printer", count: 38, trend: "+12%" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{item.item}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-2xl font-bold text-primary">{item.count}</span>
                        <span
                          className={`text-xs font-medium ${item.trend.startsWith("+") ? "text-chart-3" : "text-chart-5"}`}
                        >
                          {item.trend}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
