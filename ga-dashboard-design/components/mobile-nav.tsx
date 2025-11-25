"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  LayoutDashboard,
  Package,
  Users,
  Car,
  UserCircle,
  DoorOpen,
  Wrench,
  HelpCircle,
  FileText,
  Archive,
  Building2,
  FileCheck,
  BarChart3,
  Settings,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Aset Perusahaan", href: "/aset", icon: Package },
  { name: "Aset by Karyawan", href: "/aset-karyawan", icon: Users },
  { name: "Kendaraan Kantor", href: "/kendaraan", icon: Car },
  { name: "Supir Kantor", href: "/supir", icon: UserCircle },
  { name: "Ruangan Meeting", href: "/ruangan", icon: DoorOpen },
  { name: "Jadwal Maintenance", href: "/maintenance", icon: Wrench },
  { name: "Helpdesk GA", href: "/helpdesk", icon: HelpCircle },
  { name: "Request Form GA", href: "/request", icon: FileText },
  { name: "Inventory & ATK", href: "/inventory", icon: Archive },
  { name: "Vendor Management", href: "/vendor", icon: Building2 },
  { name: "SOP GA", href: "/sop", icon: FileCheck },
  { name: "Laporan & Analitik", href: "/laporan", icon: BarChart3 },
  { name: "User Management", href: "/users", icon: Shield },
  { name: "Pengaturan", href: "/settings", icon: Settings },
]

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="lg:hidden">
      <div className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-border bg-card px-4">
        <h1 className="text-lg font-bold text-foreground">Syaamil GA</h1>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-16">
          <nav className="h-full overflow-y-auto px-4 py-6">
            <ul role="list" className="space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-x-3 rounded-lg p-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-accent text-accent-foreground"
                          : "text-foreground hover:bg-accent hover:text-accent-foreground",
                      )}
                    >
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                      {item.name}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      )}
    </div>
  )
}
