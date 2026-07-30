"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

import { UsersTable } from "@/components/users-table" // ajusta la ruta si es necesario
import { CreateUserDialog } from "@/components/create-user-dialog" // ⬅️ importa tu diálogo de crear usuario

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
        <CreateUserDialog /> {/* ⬅️ aquí va el botón */}
      </div>

      <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Buscar por username, email o rol..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <UsersTable searchTerm={searchTerm} />
        </CardContent>
      </Card>
    </div>
  )
}
