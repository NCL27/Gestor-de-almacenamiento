"use client"

import { useEffect, useState } from "react"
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
import { CarModelResponse } from "@/types/CarModel"
import { getAllCarModel } from "@/services/carModelService"
import { DeleteModelsDialogWrapper } from "./models-components/delete-models-dialog"
import { EditModelsDialogWrapper } from "./models-components/edit-models-dialog"

interface ModelsTableProps {
  searchTerm: string
}

export function ModelsTable({ searchTerm }: ModelsTableProps) {
  const [models, setModels] = useState<CarModelResponse[]>([])
  const [token, setToken] = useState<string | null>(null)
  
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])
  
  useEffect(() => {
      if (!token) return
        const fetchModels = async () => {
          try {
            const response = await getAllCarModel(token)
            setModels(response.payload)
          } catch (err) {
            console.error("Error al obtener modelos:", err)
          }
        }
      fetchModels()
    }, [token])

  const filteredModels = models.filter((model) =>
    model.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="rounded-md border border-gray-200 dark:border-gray-800">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-100 dark:bg-zinc-800">
            <TableHead>ID</TableHead>
            <TableHead>Modelo</TableHead>
            <TableHead>Marca</TableHead>
            <TableHead>Usos</TableHead>
            <TableHead>Año de Lanzamiento</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredModels.map((model) => (
            <TableRow key={model.id}>
              <TableCell className="font-medium">{model.id}</TableCell>
              <TableCell>{model.name}</TableCell>
              <TableCell>
                <Badge variant="outline" className="font-medium bg-navy-100 text-navy-800 border-navy-300">
                  {model.brand.name}
                </Badge>
              </TableCell>
              <TableCell>{model.usageQuantity}</TableCell>
              <TableCell>
                {model.releaseYear instanceof Date
                  ? model.releaseYear.getFullYear()
                  : model.releaseYear}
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
                    <EditModelsDialogWrapper
                      id={model.id}
                      name={model.name}
                      releaseYear={
                        typeof model.releaseYear === "string"
                          ? model.releaseYear
                          : model.releaseYear.toISOString()
                      }
                      brandId={model.brand.id}
                    />
                    <DeleteModelsDialogWrapper modelId={model.id} />
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}