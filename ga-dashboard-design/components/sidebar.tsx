"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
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

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-sidebar px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center border-b border-sidebar-border">
          <h1 className="text-xl font-bold text-sidebar-foreground">Syaamil GA</h1>
        </div>
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          "group flex gap-x-3 rounded-lg p-2.5 text-sm font-medium leading-6 transition-colors",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <item.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
