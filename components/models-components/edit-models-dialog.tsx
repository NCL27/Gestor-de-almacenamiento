"use client"

import { useEffect, useState } from "react"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { putCarModel } from "@/services/carModelService"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getAllBrand } from "@/services/brandService"
import type { BrandResponse } from "@/types/Brand"

type EditModelsDialogWrapperProps = {
  id: number | string
  name: string
  releaseYear: string
  brandId: number // llega como ID de marca
}

export function EditModelsDialogWrapper({ id, name, releaseYear, brandId }: EditModelsDialogWrapperProps) {
  const [open, setOpen] = useState(false)
  const [token, setToken] = useState<string | null>(null)

  const [modelData, setModelData] = useState({
    id,
    name,
    releaseYear,
    brandId, // mantenemos marcaId para el payload
  })

  const [brands, setBrands] = useState<BrandResponse[]>([])
  const [brandsLoading, setBrandsLoading] = useState<boolean>(true)

  // JWT
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])

  // Cargar marcas
  useEffect(() => {
    let cancelled = false
    const fetchBrands = async () => {
      try {
        setBrandsLoading(true)
        const res = await getAllBrand(token ?? undefined)
        if (!cancelled) setBrands(res.payload ?? [])
      } catch (e) {
        console.error("Error cargando marcas:", e)
        if (!cancelled) setBrands([])
      } finally {
        if (!cancelled) setBrandsLoading(false)
      }
    }
    // si tu endpoint requiere token, espera a que exista
    fetchBrands()
    return () => { cancelled = true }
  }, [token])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Enviamos tal cual con marcaId (como pediste)
      await putCarModel(modelData as any, token ?? undefined)
      setOpen(false)
      window.location.reload() // mantiene tu comportamiento actual
    } catch (error) {
      console.error("Error al editar:", error)
    }
  }

  return (
    <>
      <DropdownMenuItem
        onSelect={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
        className="flex items-center cursor-pointer"
      >
        <Edit className="mr-2 h-4 w-4" />
        Editar
      </DropdownMenuItem>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Editar modelo</DialogTitle>
              <DialogDescription>
                Actualiza los datos y confirma los cambios.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              {/* Nombre */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nombre</Label>
                <Input
                  id="name"
                  value={modelData.name}
                  onChange={(e) =>
                    setModelData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="col-span-3"
                  placeholder="Ej: Model S"
                  required
                />
              </div>

              {/* Marca (Select desde API) */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="brand" className="text-right">Marca</Label>
                <div className="col-span-3">
                  <Select
                    value={String(modelData.brandId ?? "")}
                    onValueChange={(val) =>
                      setModelData((prev) => ({ ...prev, brandId: Number(val) }))
                    }
                    disabled={brandsLoading || brands.length === 0}
                  >
                    <SelectTrigger id="brand">
                      <SelectValue placeholder={brandsLoading ? "Cargando marcas..." : "Seleccionar marca"} />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((b) => (
                        <SelectItem key={b.id} value={String(b.id)}>
                          {b.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Año de lanzamiento */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="releaseYear" className="text-right">Año de lanzamiento</Label>
                <Input
                  id="releaseYear"
                  type="date"
                  min="1900-01-01"
                  max="2099-12-31"
                  value={modelData.releaseYear}
                  onChange={(e) =>
                    setModelData((prev) => ({ ...prev, releaseYear: e.target.value }))
                  }
                  className="col-span-3"
                  required
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="destructive">
                Editar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
