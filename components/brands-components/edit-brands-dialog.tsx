"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu"
import { putBrand } from "@/services/brandService"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

type EditBrandsDialogWrapperProps = {
  id: number | string
  name: string
}

export function EditBrandsDialogWrapper({ id, name }: EditBrandsDialogWrapperProps) {
  const [open, setOpen] = useState(false)

  const [brandsData, setBrandsData] = useState({
    id,
    name,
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
      console.log("Datos a editar:", brandsData)
      await putBrand(Number(brandsData.id), brandsData.name, token)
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
                  value={brandsData.name}
                  onChange={(e) =>
                    setBrandsData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  className="col-span-3"
                  placeholder="Ej: MA"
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
