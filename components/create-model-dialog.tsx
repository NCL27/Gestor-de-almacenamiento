"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { postCarModel } from "@/services/carModelService"
import { getAllBrand } from "@/services/brandService"
import type { BrandResponse } from "@/types/Brand"

type ModelFormState = {
  name: string
  brand: string // guardamos el id como string para Select; convertimos a number al enviar
  releaseYear: string // date string: YYYY-MM-DD
}

export function CreateModelDialog() {
  const [open, setOpen] = useState(false)
  const [modelData, setModelData] = useState<ModelFormState>({
    name: "",
    brand: "",
    releaseYear: "",
  })

  const [token, setToken] = useState<string | null>(null)
  const [brands, setBrands] = useState<BrandResponse[]>([])
  const [brandsLoading, setBrandsLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // JWT
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])

  // Cargar marcas desde la API
  useEffect(() => {
    let cancelled = false
    const fetchBrands = async () => {
      try {
        setBrandsLoading(true)
        const res = await getAllBrand(token ?? undefined)
        if (!cancelled) {
          setBrands(res.payload ?? [])
        }
      } catch (e) {
        console.error("Error al obtener marcas:", e)
        if (!cancelled) setBrands([])
      } finally {
        if (!cancelled) setBrandsLoading(false)
      }
    }
    // si tu API permite sin token, podrías quitar esta condición
    if (token) fetchBrands()
    return () => { cancelled = true }
  }, [token])

  const handleChange = (field: keyof ModelFormState, value: string) => {
    setModelData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!modelData.name.trim() || !modelData.brand || !modelData.releaseYear) return
    try {
      setSubmitting(true)

      const brandId = Number(modelData.brand)

      const payload = {
        name: modelData.name.trim(),
        brandId,
        releaseYear: modelData.releaseYear,
      }

      const response = await postCarModel(payload as any, token ?? undefined)
      console.log("Modelo creado:", response.payload)
      setModelData({ name: "", brand: "", releaseYear: "" })
      setOpen(false)
      window.location.reload()
    } catch (error) {
      console.error("Error al crear el Modelo:", error)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Modelo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Modelo</DialogTitle>
            <DialogDescription>Ingrese los detalles del nuevo modelo de vehículo.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {/* Nombre */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Nombre</Label>
              <Input
                id="name"
                value={modelData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="col-span-3"
                placeholder="Ej: Corolla"
                required
              />
            </div>

            {/* Marca desde API */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="brand" className="text-right">Marca</Label>
              <div className="col-span-3">
                <Select
                  value={modelData.brand}
                  onValueChange={(value) => handleChange("brand", value)}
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

            {/* Año (fecha de lanzamiento) */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="releaseYear" className="text-right">Año</Label>
              <Input
                id="releaseYear"
                type="date"
                min="1900-01-01"
                max="2099-12-31"
                value={modelData.releaseYear}
                onChange={(e) => handleChange("releaseYear", e.target.value)}
                className="col-span-3"
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting || brandsLoading || !modelData.brand}>
              {submitting ? "Guardando..." : "Guardar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
