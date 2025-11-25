"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Plus, Download } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const assetData = [
  {
    id: "AST-001",
    name: "Laptop Dell Latitude",
    category: "Elektronik",
    location: "IT Office",
    condition: "Baik",
    status: "Digunakan",
    assignedTo: "John Doe",
  },
  {
    id: "AST-002",
    name: "Meja Kantor",
    category: "Furniture",
    location: "Ruang 301",
    condition: "Baik",
    status: "Tersedia",
    assignedTo: "-",
  },
  {
    id: "AST-003",
    name: "Printer HP LaserJet",
    category: "Elektronik",
    location: "Admin",
    condition: "Perlu Perbaikan",
    status: "Maintenance",
    assignedTo: "-",
  },
  {
    id: "AST-004",
    name: "AC Split 1.5 PK",
    category: "Elektronik",
    location: "Meeting Room A",
    condition: "Baik",
    status: "Tersedia",
    assignedTo: "-",
  },
  {
    id: "AST-005",
    name: "Proyektor Epson",
    category: "Elektronik",
    location: "Meeting Room B",
    condition: "Baik",
    status: "Digunakan",
    assignedTo: "Training Dept",
  },
  {
    id: "AST-006",
    name: "Kursi Ergonomic",
    category: "Furniture",
    location: "Ruang 302",
    condition: "Baik",
    status: "Digunakan",
    assignedTo: "Jane Smith",
  },
]

export default function AsetPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredData = assetData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Aset Perusahaan</h1>
            <p className="text-muted-foreground">Kelola dan pantau semua aset perusahaan</p>
          </div>
          <Button className="sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Aset
          </Button>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Cari aset berdasarkan nama atau ID..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Daftar Aset</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Aset</TableHead>
                    <TableHead>Nama Aset</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Lokasi</TableHead>
                    <TableHead>Kondisi</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned To</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>
                        <Badge variant={item.condition === "Baik" ? "default" : "destructive"}>{item.condition}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.status === "Tersedia" ? "secondary" : "default"}>{item.status}</Badge>
                      </TableCell>
                      <TableCell>{item.assignedTo}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
