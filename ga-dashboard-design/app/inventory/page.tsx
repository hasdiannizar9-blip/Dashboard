"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Archive, AlertTriangle, TrendingDown, Package } from "lucide-react"
import { Progress } from "@/components/ui/progress"

const inventoryItems = [
  { name: "Kertas A4", category: "ATK", stock: 45, minStock: 20, unit: "rim", status: "Normal" },
  { name: "Pulpen", category: "ATK", stock: 150, minStock: 100, unit: "pcs", status: "Normal" },
  { name: "Spidol Whiteboard", category: "ATK", stock: 12, minStock: 20, unit: "pcs", status: "Low Stock" },
  { name: "Tinta Printer", category: "Elektronik", stock: 8, minStock: 15, unit: "cartridge", status: "Low Stock" },
  { name: "Post-it Notes", category: "ATK", stock: 35, minStock: 25, unit: "pack", status: "Normal" },
  { name: "Stapler", category: "ATK", stock: 25, minStock: 15, unit: "pcs", status: "Normal" },
  { name: "Folder", category: "ATK", stock: 5, minStock: 30, unit: "pcs", status: "Critical" },
  { name: "Amplop", category: "ATK", stock: 80, minStock: 50, unit: "pack", status: "Normal" },
]

export default function InventoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-balance">Inventory & ATK</h1>
            <p className="text-muted-foreground">Kelola stok alat tulis dan perlengkapan kantor</p>
          </div>
          <Button className="sm:w-auto">
            <Package className="mr-2 h-4 w-4" />
            Tambah Item
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Items</CardTitle>
              <Archive className="h-5 w-5 text-chart-1" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">156</div>
              <p className="text-xs text-muted-foreground mt-1">Jenis barang</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock</CardTitle>
              <AlertTriangle className="h-5 w-5 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">Perlu restock</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Out of Stock</CardTitle>
              <TrendingDown className="h-5 w-5 text-chart-5" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">3</div>
              <p className="text-xs text-muted-foreground mt-1">Habis</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Request Bulan Ini</CardTitle>
              <Package className="h-5 w-5 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">47</div>
              <p className="text-xs text-muted-foreground mt-1">Permintaan</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Status Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {inventoryItems.map((item, i) => {
                const percentage = (item.stock / item.minStock) * 100
                return (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <p className="font-medium">{item.name}</p>
                          <Badge variant="outline" className="text-xs">
                            {item.category}
                          </Badge>
                          {item.status !== "Normal" && (
                            <Badge
                              variant={item.status === "Critical" ? "destructive" : "default"}
                              className={item.status === "Low Stock" ? "bg-chart-4/10 text-chart-4" : ""}
                            >
                              {item.status}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Stock: {item.stock} {item.unit} • Min: {item.minStock} {item.unit}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Restock
                      </Button>
                    </div>
                    <Progress
                      value={percentage}
                      className={
                        percentage < 50
                          ? "[&>div]:bg-destructive"
                          : percentage < 100
                            ? "[&>div]:bg-chart-4"
                            : "[&>div]:bg-chart-3"
                      }
                    />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
