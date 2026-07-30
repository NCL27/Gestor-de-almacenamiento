"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Edit, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { InventoryResponse } from "@/types/Inventory"
import { getAllInventory } from "@/services/InventoryService"
import { DeleteInventoryDialogWrapper } from "./inventory-components/delete-inventory-dialog"
import { EditInventoryDialogWrapper } from "./inventory-components/edit-inventory-dialog"

interface InventoryTableProps {
  searchTerm: string,
  tableId?: string 
}

function normalizeModels(cm: unknown): Array<{ id?: number; name?: string; releaseYear?: string | Date; usageQuantity?: number }> {
  if (Array.isArray(cm)) return cm.filter(Boolean) as any[]
  return cm ? [cm as any] : []
}

function getModelNames(item: any): string[] {
  return normalizeModels(item?.carModel)
    .map(m => m?.name)
    .filter((n): n is string => Boolean(n))
}

function getModelYears(item: any): number[] {
  const years = normalizeModels(item?.carModel)
    .map(m => {
      const ry = m?.releaseYear
      if (!ry) return null
      if (ry instanceof Date) return ry.getFullYear()
      const d = new Date(ry)
      return isNaN(d.getTime()) ? null : d.getFullYear()
    })
    .filter((y): y is number => y !== null)
  return Array.from(new Set(years)).sort((a, b) => a - b)
}

export function InventoryTable({ searchTerm, tableId }: InventoryTableProps) {
  const [data, setData] = useState<InventoryResponse[]>([])
  const [filteredData, setFilteredData] = useState<InventoryResponse[]>([])
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Leer el JWT desde localStorage en el cliente
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])

  useEffect(() => {
    if (!token) return
    const fetchInventory = async () => {
      try {
        const response = await getAllInventory(token)
        setData(response.payload)
        setLoading(false)
      } catch (err) {
        console.error("Error al obtener inventario:", err)
        setLoading(false)
      }
    }
    fetchInventory()
  }, [token])

  useEffect(() => {
    let tempData = data

    if (searchTerm.trim() !== "") {
      const lowerTerm = searchTerm.toLowerCase()
      tempData = tempData.filter((item: any) => {
        const modelNames = getModelNames(item).map(n => n.toLowerCase())
        const matchModel = modelNames.some(n => n.includes(lowerTerm))
        const matchFeature = item.feature?.some((f: any) =>
          String(f?.abreviation ?? "").toLowerCase().includes(lowerTerm)
        )
        return matchModel || matchFeature
      })
    }

    setFilteredData(tempData)
  }, [searchTerm, data])

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "1":
        return "bg-green-100 text-green-800"
      case "2":
        return "bg-yellow-100 text-yellow-800"
      case "3":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) return <div>Cargando inventario...</div>

  return (
    <div>
      <div className="rounded-md border border-gray-200 dark:border-gray-800">
        <Table>
          <Table id={tableId}></Table>
          <TableHeader>
            <TableRow className="bg-gray-100 dark:bg-zinc-800">
              <TableHead>Inventario</TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead>Característica</TableHead>
              <TableHead>Modelos</TableHead>
            {/*  <TableHead>Años</TableHead> */}
              <TableHead>Condición</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Precio</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((item: any) => {
              const modelNames = getModelNames(item)
              const years = getModelYears(item)

              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.id}</TableCell>
                  <TableCell className="text-left">{item.description}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {Array.isArray(item.feature)
                          ? item.feature.map((x: any) => x?.abreviation).filter(Boolean).join(", ")
                          : ""}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    {Array.isArray(item.carModel) && item.carModel.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {item.carModel.map((m: any, idx: number) => {
                          let year = null
                          if (m?.releaseYear) {
                            const d = new Date(m.releaseYear)
                            year = isNaN(d.getTime()) ? null : d.getFullYear()
                          }

                          return (
                            <Badge
                              key={`${m?.name}-${idx}`}
                              variant="outline"
                              className="font-medium bg-navy-100 text-navy-800 border-navy-300"
                            >
                              {m?.name} {year ? `(${year})` : ""}
                            </Badge>
                          )
                        })}
                      </div>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </TableCell>

                  {/* <TableCell>
                    {years.length > 0 ? years.join(", ") : <span className="text-gray-500">—</span>}
                  </TableCell> */}

                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getConditionColor(
                        String(item?.condition?.abreviation ?? "")
                      )}`}
                    >
                      {item?.condition?.abreviation ?? "—"}
                    </span>
                  </TableCell>

                  <TableCell className="text-right">{item.stock}</TableCell>

                  <TableCell className="text-right font-medium">
                    {typeof item.price === "number"
                      ? `$${item.price.toLocaleString("es-DO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                      : "—"}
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
                        <EditInventoryDialogWrapper
                                              id={item.id}
                                              description={item.description}
                                              featuresId={item.feature.map((f: any) => f.id)}
                                              carModelId={item.carModel.map((m: any) => m.id)}
                                              conditionId={item.condition.id}
                                              stock={item.stock}
                                              price={item.price}
                                            />
                        <DeleteInventoryDialogWrapper inventoryId={item.id} />
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
