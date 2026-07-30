"use client"
import { useEffect, useMemo, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Plus } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getAllCondition } from "@/services/ConditionService"
import { ConditionResponse } from "../types/Condition"
import { EditConditionDialogWrapper } from "./condition-components/edit-condition-dialog"
import { DeleteConditionDialogWrapper } from "./condition-components/delete-condition-dialog"

interface ConditionsTableProps {
  searchTerm: string
}

export function ConditionsTable({ searchTerm }: ConditionsTableProps) {
  const [conditions, setConditions] = useState<ConditionResponse[]>([])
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
        const fetchConditions = async () => {
          try {
            const response = await getAllCondition(token)
            setConditions(response.payload)
          } catch (err) {
            console.error("Error al obtener condiciones:", err)
          }
        }
        fetchConditions()
      }, [token])

  const filtered = useMemo(() => {
    const q = searchTerm.toLowerCase()
    return conditions.filter((c) =>
      (c.abreviation ?? "").toLowerCase().includes(q) ||
      (c.description ?? "").toLowerCase().includes(q)
    )
  }, [conditions, searchTerm])

  return (
    <div className="space-y-4">
      <div className="rounded-md border border-gray-200 dark:border-gray-800">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100 dark:bg-zinc-800">
              <TableHead>ID</TableHead>
              <TableHead>Abreviación</TableHead>
              <TableHead>Descripción</TableHead>
              <TableHead>Cantidad de usos</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((cond) => (
              <TableRow key={cond.id}>
                <TableCell className="font-medium">{cond.id}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-medium bg-navy-100 text-navy-800 border-navy-300">
                    {cond.abreviation}
                  </Badge>
                </TableCell>
                <TableCell>{cond.description ?? "—"}</TableCell>
                <TableCell>{cond.usageQuantity ?? 0}</TableCell>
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
                      <EditConditionDialogWrapper
                        id={cond.id}
                        abreviation={cond.abreviation}
                        description={cond.description ?? ""}
                      />
                      <DeleteConditionDialogWrapper conditionId={cond.id} />
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-sm text-muted-foreground py-6">
                  No hay condiciones que coincidan con la búsqueda.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
