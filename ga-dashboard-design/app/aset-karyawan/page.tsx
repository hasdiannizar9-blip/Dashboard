"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, UserPlus } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const employeeAssets = [
  {
    id: "EMP-001",
    name: "Ahmad Fauzi",
    department: "IT",
    assets: [
      { name: "Laptop Dell", id: "AST-001", checkoutDate: "2024-01-15" },
      { name: "Mouse Wireless", id: "AST-045", checkoutDate: "2024-01-15" },
    ],
  },
  {
    id: "EMP-002",
    name: "Siti Nurhaliza",
    department: "HR",
    assets: [{ name: "Laptop HP", id: "AST-023", checkoutDate: "2024-02-10" }],
  },
  {
    id: "EMP-003",
    name: "Budi Santoso",
    department: "Finance",
    assets: [
      { name: "Laptop Lenovo", id: "AST-034", checkoutDate: "2024-01-20" },
      { name: "Kalkulator Scientific", id: "AST-067", checkoutDate: "2024-01-20" },
    ],
  },
  {
    id: "EMP-004",
    name: "Dewi Lestari",
    department: "Marketing",
    assets: [
      { name: "MacBook Pro", id: "AST-015", checkoutDate: "2024-03-05" },
      { name: "iPad Pro", id: "AST-078", checkoutDate: "2024-03-05" },
    ],
  },
]

export default function AsetKaryawanPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredData = employeeAssets.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Aset by Karyawan</h1>
            <p className="text-muted-foreground">Pantau aset yang dipegang oleh karyawan</p>
          </div>
          <Button className="sm:w-auto">
            <UserPlus className="mr-2 h-4 w-4" />
            Assign Aset
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Cari karyawan..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredData.map((employee) => (
            <Card key={employee.id}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {employee.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{employee.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{employee.department}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Aset</span>
                    <Badge>{employee.assets.length} item</Badge>
                  </div>
                  <div className="space-y-2">
                    {employee.assets.map((asset, i) => (
                      <div key={i} className="rounded-lg border border-border p-3">
                        <p className="font-medium text-sm">{asset.name}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-muted-foreground">{asset.id}</p>
                          <p className="text-xs text-muted-foreground">{asset.checkoutDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full bg-transparent" size="sm">
                    Kelola Aset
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
