"use client"
import { useEffect, useMemo, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { ToggleUserLockDialogWrapper } from "./users-components/disable-user-dialog"
import { GetAllUser } from "@/services/accountService" // ajusta la ruta

export interface UsersResponseDto {
  id: string
  username: string
  email: string
  emailConfirmed: boolean
  isLockedOut: boolean
  roles: string[]
}

interface UsersTableProps {
  searchTerm: string
}

export function UsersTable({ searchTerm }: UsersTableProps) {
  const [users, setUsers] = useState<UsersResponseDto[]>([])
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])

  useEffect(() => {
    if (!token) return
    const fetchUsers = async () => {
      setLoading(true)
      try {
        const resp = await GetAllUser(token)
        const list =
          Array.isArray(resp?.payload) ? resp.payload :
          Array.isArray(resp) ? resp :
          Array.isArray(resp?.data) ? resp.data : []
        setUsers(list as UsersResponseDto[])
      } catch (err) {
        console.error("Error al obtener usuarios:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [token])

  const filtered = useMemo(() => {
    const q = (searchTerm ?? "").toLowerCase().trim()
    if (!q) return users
    return users.filter((u) => {
      const rolesText = (u.roles ?? []).join(" ").toLowerCase()
      return (
        (u.username ?? "").toLowerCase().includes(q) ||
        (u.email ?? "").toLowerCase().includes(q) ||
        rolesText.includes(q)
      )
    })
  }, [users, searchTerm])

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-gray-200 dark:border-gray-800">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100 dark:bg-zinc-800">
              <TableHead>ID</TableHead>
              <TableHead>Username</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Roles</TableHead>
              <TableHead>Verificado</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading && (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-6">
                  Cargando usuarios…
                </TableCell>
              </TableRow>
            )}

            {!loading && filtered.map((u) => {
              const isOwner = (u.roles ?? []).some((r) => r.toLowerCase() === "owner")
              return (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.id}</TableCell>
                  <TableCell>{u.username}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell className="space-x-1">
                    {(u.roles ?? []).length > 0 ? (
                      (u.roles ?? []).map((r) => (
                        <Badge key={r} variant="outline" className="font-medium">
                          {r}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={u.emailConfirmed ? "default" : "outline"}>
                      {u.emailConfirmed ? "Sí" : "No"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={u.isLockedOut ? "destructive" : "secondary"}>
                      {u.isLockedOut ? "Bloqueado" : "Activo"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menú</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {/* Si no es Owner, puede deshabilitar/habilitar */}
                        {!isOwner ? (
                          <ToggleUserLockDialogWrapper
                            email={u.email}
                            isLockedOut={u.isLockedOut}
                          />
                        ) : (
                          <span className="text-sm text-gray-400 px-2">
                            No disponible para Owner
                          </span>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}

            {!loading && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-6">
                  No hay usuarios que coincidan con la búsqueda.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
