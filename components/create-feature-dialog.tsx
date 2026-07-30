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
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { postFeature } from "@/services/FeatureService"

export function CreateFeatureDialog() {
  const [open, setOpen] = useState(false)
  const [featureData, setFeatureData] = useState({
    abreviation: "",
    description: "",
  })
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
    console.log("Nueva característica:", featureData)

    try {
      const response = await postFeature(featureData, token ?? undefined)
      console.log("Marca creada:", response.payload)
      setFeatureData({ abreviation: "", description: "" })
      setOpen(false)
    } catch (error) {
      console.error("Error al crear la marca:", error)
    }
    window.location.reload()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Característica
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Crear Nueva Característica</DialogTitle>
            <DialogDescription>Ingrese los detalles de la nueva característica para piezas.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="abbreviation" className="text-right">
                Abreviación
              </Label>
              <Input
                id="abbreviation"
                value={featureData.abreviation}
                onChange={(e) =>
                  setFeatureData({
                    ...featureData,
                    abreviation: e.target.value,
                  })
                }
                className="col-span-3"
                placeholder="Ej: MA"
                required
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Descripción
              </Label>
              <Textarea
                id="description"
                value={featureData.description}
                onChange={(e) =>
                  setFeatureData({
                    ...featureData,
                    description: e.target.value,
                  })
                }
                className="col-span-3"
                placeholder="Ej: Motor de Arranque"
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
