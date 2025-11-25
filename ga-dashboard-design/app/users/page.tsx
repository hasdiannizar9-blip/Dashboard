"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Shield, UserPlus } from "lucide-react"

const users = [
  { id: 1, name: "Ahmad Fauzi", email: "ahmad.fauzi@syaamil.com", role: "Admin", department: "IT", status: "Active" },
  { id: 2, name: "Siti Nurhaliza", email: "siti.n@syaamil.com", role: "User", department: "HR", status: "Active" },
  { id: 3, name: "Budi Santoso", email: "budi.s@syaamil.com", role: "User", department: "Finance", status: "Active" },
  {
    id: 4,
    name: "Dewi Lestari",
    email: "dewi.l@syaamil.com",
    role: "Manager",
    department: "Marketing",
    status: "Active",
  },
  {
    id: 5,
    name: "Eko Prasetyo",
    email: "eko.p@syaamil.com",
    role: "User",
    department: "Operations",
    status: "Inactive",
  },
  { id: 6, name: "Fitri Handayani", email: "fitri.h@syaamil.com", role: "Admin", department: "GA", status: "Active" },
]

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">User & Role Management</h1>
            <p className="text-muted-foreground">Kelola pengguna dan hak akses sistem</p>
          </div>
          <Button className="sm:w-auto">
            <UserPlus className="mr-2 h-4 w-4" />
            Tambah User
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
              <Shield className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">87</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Admin</CardTitle>
              <Shield className="h-5 w-5 text-chart-5" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Manager</CardTitle>
              <Shield className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Users</CardTitle>
              <Shield className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">82</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Pengguna</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar>
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline">{user.department}</Badge>
                    <Badge
                      variant={
                        user.role === "Admin" ? "destructive" : user.role === "Manager" ? "default" : "secondary"
                      }
                    >
                      {user.role}
                    </Badge>
                    <Badge
                      variant={user.status === "Active" ? "secondary" : "outline"}
                      className={user.status === "Active" ? "bg-chart-3/10 text-chart-3" : ""}
                    >
                      {user.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      Edit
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
