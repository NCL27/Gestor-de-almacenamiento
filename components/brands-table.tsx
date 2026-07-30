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
import { getAllBrand } from "@/services/brandService"
import { BrandResponse } from "@/types/Brand"
import { DeleteBrandsDialogWrapper } from "./brands-components/delete-brands-dialog"
import { EditBrandsDialogWrapper } from "./brands-components/edit-brands-dialog"

interface BrandsTableProps {
  searchTerm: string
}

export function BrandsTable({ searchTerm }: BrandsTableProps) {
  const [brands, setBrands] = useState<BrandResponse[]>([])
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
      const fetchBrands = async () => {
        try {
          const response = await getAllBrand(token)
          setBrands(response.payload)
        } catch (err) {
          console.error("Error al obtener marcas:", err)
        }
      }
      fetchBrands()
    }, [token])
    
  const filteredBrands = brands.filter((brand) =>
    brand.name.toString().toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="rounded-md border border-gray-200 dark:border-gray-800">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-100 dark:bg-zinc-800">
            <TableHead>ID</TableHead>
            <TableHead>Nombre de la Marca</TableHead>
            <TableHead>Cantidad de usos</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredBrands.map((brand) => (
            <TableRow key={brand.id}>
              <TableCell className="font-medium">{brand.id}</TableCell>
              <TableCell>
                <Badge variant="outline" className="font-medium bg-navy-100 text-navy-800 border-navy-300">
                  {brand.name}
                </Badge>
              </TableCell>
              <TableCell>{brand.usageQuantity}</TableCell>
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
                    <EditBrandsDialogWrapper id={brand.id} name={brand.name} />
                    <DeleteBrandsDialogWrapper brandId={brand.id} />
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
