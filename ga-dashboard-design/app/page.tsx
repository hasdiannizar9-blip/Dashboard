import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Car, UserCircle, DoorOpen, HelpCircle, FileText } from "lucide-react"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

const statsData = [
  { name: "Total Aset", value: "1,247", icon: Package, color: "text-chart-1" },
  { name: "Kendaraan", value: "28", icon: Car, color: "text-chart-2" },
  { name: "Supir Aktif", value: "15", icon: UserCircle, color: "text-chart-3" },
  { name: "Ruang Meeting", value: "12", icon: DoorOpen, color: "text-chart-4" },
  { name: "Ticket Open", value: "8", icon: HelpCircle, color: "text-chart-5" },
  { name: "Request Pending", value: "23", icon: FileText, color: "text-chart-1" },
]

const monthlyData = [
  { month: "Jan", aset: 45, request: 32 },
  { month: "Feb", aset: 52, request: 41 },
  { month: "Mar", aset: 48, request: 38 },
  { month: "Apr", aset: 61, request: 45 },
  { month: "Mei", aset: 55, request: 52 },
  { month: "Jun", aset: 67, request: 49 },
]

const vehicleUsage = [
  { name: "Senin", usage: 18 },
  { name: "Selasa", usage: 22 },
  { name: "Rabu", usage: 20 },
  { name: "Kamis", usage: 25 },
  { name: "Jumat", usage: 19 },
  { name: "Sabtu", usage: 12 },
  { name: "Minggu", usage: 8 },
]

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard Overview</h1>
          <p className="text-muted-foreground">Selamat datang di sistem General Affairs Syaamil Group</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {statsData.map((stat) => (
            <Card key={stat.name}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.name}</CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Bulanan</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Line type="monotone" dataKey="aset" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="request" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Penggunaan Kendaraan Mingguan</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={vehicleUsage}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="usage" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Request kendaraan", user: "Ahmad Fauzi", time: "5 menit yang lalu", status: "pending" },
                {
                  action: "Maintenance AC Ruang 301",
                  user: "Siti Nurhaliza",
                  time: "1 jam yang lalu",
                  status: "completed",
                },
                { action: "Peminjaman Proyektor", user: "Budi Santoso", time: "2 jam yang lalu", status: "approved" },
                {
                  action: "Laporan kerusakan printer",
                  user: "Dewi Lestari",
                  time: "3 jam yang lalu",
                  status: "in-progress",
                },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.user} • {activity.time}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      activity.status === "completed"
                        ? "bg-chart-3/10 text-chart-3"
                        : activity.status === "approved"
                          ? "bg-chart-4/10 text-chart-4"
                          : activity.status === "in-progress"
                            ? "bg-chart-2/10 text-chart-2"
                            : "bg-chart-1/10 text-chart-1"
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
