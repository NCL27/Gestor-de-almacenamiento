"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import {
  Wrench,
  Tag,
  Car,
  Warehouse,
  LogOut,
  Package2,
  LayoutDashboard,
  StarHalf,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { logOut } from "@/services/loginService"

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [loggingOut, setLoggingOut] = useState(false)
  const [roles, setRoles] = useState<string[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth")
      if (!raw) return
      const parsed = JSON.parse(raw)
      if (parsed?.roles) {
        setRoles(parsed.roles.map((r: string) => r.toLowerCase()))
      }
    } catch {
      setRoles([])
    }
  }, [])

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Inventario", href: "/inventory", icon: Warehouse },
    { name: "Modelos", href: "/models", icon: Car },
    { name: "Características", href: "/features", icon: Wrench },
    { name: "Marcas", href: "/brands", icon: Tag },
    { name: "Condiciones", href: "/conditions", icon: StarHalf },
    { name: "Users", href: "/users", icon: User, restricted: true }, // <- restricción
  ]

  const handleLogout = async () => {
    if (loggingOut) return
    setLoggingOut(true)
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("auth") : null
      const token = raw ? (JSON.parse(raw)?.jwToken ?? null) : null
      if (token) {
        await logOut({}, token)
      }
    } catch (err) {
      console.error("Error al cerrar sesión:", err)
    } finally {
      try {
        localStorage.removeItem("auth")
      } catch {}
      router.replace("/")
      setLoggingOut(false)
    }
  }

  const canSeeRestricted = roles.includes("admin") || roles.includes("owner")

  return (
    <aside className="w-64 bg-navy-900 text-white min-h-screen flex flex-col">
      <div className="flex h-[60px] items-center border-b border-navy-700 px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Package2 className="h-6 w-6" />
          <span>SilRob</span>
        </Link>
      </div>

      <nav className="p-4 flex-1">
        <ul className="space-y-2">
          {menuItems
            .filter((item) => {
              if (item.restricted) {
                return canSeeRestricted
              }
              return true
            })
            .map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-gray-300 hover:bg-navy-700"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </Link>
                </li>
              )
            })}
        </ul>
      </nav>

      <div className="p-4 border-t border-navy-700">
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:text-white hover:bg-navy-700"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <LogOut className="h-4 w-4 mr-2" />
          {loggingOut ? "Cerrando sesión..." : "Cerrar Sesión"}
        </Button>
      </div>
    </aside>
  )
}
