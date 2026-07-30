"use client"

import { useEffect, useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getAllFeature } from "@/services/FeatureService"
import { FeatureResponse } from "@/types/Feature"
import { DeleteFeatureDialogWrapper } from "./feature-components/delete-feature-dialog"
import { EditFeatureDialogWrapper } from "./feature-components/edit-feature-dialog"

export function FeaturesTable({ searchTerm }: { searchTerm: string }) {
  const [features, setFeatures] = useState<FeatureResponse[]>([])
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
        const fetchFeatures = async () => {
          try {
            const response = await getAllFeature(token)
            setFeatures(response.payload)
          } catch (err) {
            console.error('Error al obtener características:', err)
          }
        }
        fetchFeatures()
      }, [token])

  const filteredFeatures = features.filter((feature) =>
    feature.abreviation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    feature.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="rounded-md border border-gray-200 dark:border-gray-800">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-100 dark:bg-zinc-800">
            <TableHead>ID</TableHead>
            <TableHead>Abreviación</TableHead>
            <TableHead>Descripción</TableHead>            
            <TableHead>Cantidad de Usos</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredFeatures.map((feature) => (
            <TableRow key={feature.id}>
              <TableCell className="font-medium">{feature.id}</TableCell>
              <TableCell className="font-medium">{feature.abreviation}</TableCell>
              <TableCell>{feature.description}</TableCell>
              <TableCell>{feature.usageQuantity}</TableCell>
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
                    <EditFeatureDialogWrapper
                      id={feature.id}
                      abreviation={feature.abreviation}
                      description={feature.description}
                    />
                    <DeleteFeatureDialogWrapper featureId={feature.id} />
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
