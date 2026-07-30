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
import { Plus } from "lucide-react"
import { postBrand } from "@/services/brandService"  // Importa el servicio

export function CreateBrandDialog() {
  const [open, setOpen] = useState(false)
  const [brandName, setBrandName] = useState("")
  const [token, setToken] = useState<string | null>(null)
    
    useEffect(() => {
      const storedAuth = localStorage.getItem("auth")
      if (storedAuth) {
        const parsed = JSON.parse(storedAuth)
        setToken(parsed.jwToken)
      }
    }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await postBrand(brandName, token ?? undefined)
      console.log("Marca creada:", response.payload)
      setBrandName("")
      setOpen(false)
      window.location.reload()
    } catch (error) {
      console.error("Error al crear la marca:", error)
    }
  }
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Marca
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Crear Nueva Marca</DialogTitle>
            <DialogDescription>Ingrese el nombre de la nueva marca de vehículos.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Nombre
              </Label>
              <Input
                id="name"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="col-span-3"
                placeholder="Ej: Toyota"
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}