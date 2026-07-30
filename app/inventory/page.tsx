"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PlusCircle, Filter, Download, Search } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { InventoryTable } from "@/components/inventory-table"
import { CreateInventoryDialog } from "@/components/create-inventory-dialog"

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Inventario de Piezas</h1>
         <CreateInventoryDialog />
      </div>

      <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Buscar por nombre, marca o modelo..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
          </div>

          <InventoryTable searchTerm={searchTerm} />
        </CardContent>
      </Card>
    </div>
  )
}
