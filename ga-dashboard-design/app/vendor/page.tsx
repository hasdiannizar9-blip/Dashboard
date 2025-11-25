"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Phone, Mail, Calendar } from "lucide-react"

const vendors = [
  {
    id: "VND-001",
    name: "PT Cleaning Service Indonesia",
    category: "Cleaning",
    contact: "0812-3456-7890",
    email: "info@cleaningid.com",
    contractStart: "2024-01-01",
    contractEnd: "2024-12-31",
    status: "Active",
  },
  {
    id: "VND-002",
    name: "CV Maintenance Teknologi",
    category: "Maintenance",
    contact: "0813-4567-8901",
    email: "support@maintech.com",
    contractStart: "2023-06-01",
    contractEnd: "2025-05-31",
    status: "Active",
  },
  {
    id: "VND-003",
    name: "PT Security Terpercaya",
    category: "Security",
    contact: "0814-5678-9012",
    email: "contact@security.com",
    contractStart: "2024-01-01",
    contractEnd: "2024-06-30",
    status: "Expiring Soon",
  },
  {
    id: "VND-004",
    name: "UD Alat Tulis Kantor",
    category: "ATK Supplier",
    contact: "0815-6789-0123",
    email: "sales@atk-ud.com",
    contractStart: "2024-03-01",
    contractEnd: "2025-02-28",
    status: "Active",
  },
]

export default function VendorPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Vendor Management</h1>
            <p className="text-muted-foreground">Kelola vendor dan kontrak kerjasama</p>
          </div>
          <Button className="sm:w-auto">
            <Building2 className="mr-2 h-4 w-4" />
            Tambah Vendor
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Vendor</CardTitle>
              <Building2 className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">24</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Contract</CardTitle>
              <Building2 className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">18</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Expiring Soon</CardTitle>
              <Calendar className="h-5 w-5 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">3</div>
              <p className="text-xs text-muted-foreground mt-1">{"< 3 bulan"}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Spending</CardTitle>
              <Building2 className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2.4M</div>
              <p className="text-xs text-muted-foreground mt-1">Tahun ini</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {vendors.map((vendor) => (
            <Card key={vendor.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{vendor.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{vendor.category}</p>
                    </div>
                  </div>
                  <Badge
                    variant={vendor.status === "Active" ? "secondary" : "default"}
                    className={vendor.status === "Expiring Soon" ? "bg-chart-4/10 text-chart-4" : ""}
                  >
                    {vendor.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{vendor.contact}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{vendor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {vendor.contractStart} - {vendor.contractEnd}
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
