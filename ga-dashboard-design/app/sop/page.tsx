"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileCheck, Download, Eye, FileText } from "lucide-react"

const sopDocuments = [
  {
    id: "SOP-001",
    title: "SOP Penggunaan Kendaraan Kantor",
    category: "Kendaraan",
    version: "v2.1",
    lastUpdate: "2024-11-15",
    pages: 8,
  },
  {
    id: "SOP-002",
    title: "SOP Peminjaman Aset",
    category: "Aset",
    version: "v1.5",
    lastUpdate: "2024-10-20",
    pages: 6,
  },
  {
    id: "SOP-003",
    title: "SOP Booking Ruangan Meeting",
    category: "Fasilitas",
    version: "v1.2",
    lastUpdate: "2024-09-30",
    pages: 5,
  },
  {
    id: "SOP-004",
    title: "SOP Maintenance Berkala",
    category: "Maintenance",
    version: "v2.0",
    lastUpdate: "2024-11-10",
    pages: 12,
  },
  {
    id: "SOP-005",
    title: "SOP Penanganan Complaint GA",
    category: "Helpdesk",
    version: "v1.8",
    lastUpdate: "2024-10-05",
    pages: 7,
  },
  {
    id: "SOP-006",
    title: "SOP Pengelolaan Inventory ATK",
    category: "Inventory",
    version: "v1.3",
    lastUpdate: "2024-08-25",
    pages: 9,
  },
  {
    id: "SOP-007",
    title: "SOP Vendor Management",
    category: "Vendor",
    version: "v1.0",
    lastUpdate: "2024-07-15",
    pages: 10,
  },
  {
    id: "SOP-008",
    title: "SOP Keamanan dan Keselamatan Kerja",
    category: "K3",
    version: "v2.5",
    lastUpdate: "2024-11-01",
    pages: 15,
  },
]

export default function SOPPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">SOP GA</h1>
            <p className="text-muted-foreground">Dokumen Standard Operating Procedure General Affairs</p>
          </div>
          <Button className="sm:w-auto">
            <FileCheck className="mr-2 h-4 w-4" />
            Upload SOP
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Dokumen</CardTitle>
              <FileCheck className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">45</div>
              <p className="text-xs text-muted-foreground mt-1">SOP Dokumen</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Kategori</CardTitle>
              <FileText className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Kategori SOP</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Updated</CardTitle>
              <FileCheck className="h-5 w-5 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">Bulan ini</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Downloads</CardTitle>
              <Download className="h-5 w-5 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">324</div>
              <p className="text-xs text-muted-foreground mt-1">Bulan ini</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sopDocuments.map((doc) => (
            <Card key={doc.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-muted">
                    <FileCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg leading-tight">{doc.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {doc.category} • {doc.version}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Last Update</span>
                  <span className="font-medium text-foreground">{doc.lastUpdate}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Pages</span>
                  <span className="font-medium text-foreground">{doc.pages} halaman</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button className="flex-1" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Download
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
