"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu"
import { putFeature } from "@/services/FeatureService"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

type EditFeatureDialogWrapperProps = {
  id: number | string
  abreviation: string
  description: string
}

export function EditFeatureDialogWrapper({ id, abreviation, description }: EditFeatureDialogWrapperProps) {
  const [open, setOpen] = useState(false)

  const [featureData, setFeatureData] = useState({
    id,
    abreviation,
    description,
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

    try {
      console.log("Datos a editar:", featureData)
      await putFeature(featureData, token ?? undefined)
      setOpen(false)
    } catch (error) {
      console.error("Error al editar:", error)
    }
    window.location.reload()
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
              <DialogTitle>Editar característica</DialogTitle>
              <DialogDescription>
                Puedes revisar los datos antes de confirmar la Edicion.
              </DialogDescription>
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
                    setFeatureData((prev) => ({
                      ...prev,
                      abreviation: e.target.value,
                    }))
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
                    setFeatureData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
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
