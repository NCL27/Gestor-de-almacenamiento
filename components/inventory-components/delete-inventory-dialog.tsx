"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Trash } from "lucide-react"
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu"
import { deleteInventory } from "@/services/InventoryService"

type DeleteInventoryDialogWrapperProps = {
  inventoryId: number | string
}

export function DeleteInventoryDialogWrapper({ inventoryId }: DeleteInventoryDialogWrapperProps) {
  const [open, setOpen] = useState(false)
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
      console.log("Eliminando inventario con ID:", inventoryId)
      await deleteInventory(Number(inventoryId), token ?? undefined)
      setOpen(false)
    } catch (error) {
      console.error("Error al eliminar:", error)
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
        className="flex items-center cursor-pointer text-red-600"
      >
        <Trash className="mr-2 h-4 w-4" />
        Eliminar
      </DropdownMenuItem>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>¿Estás seguro?</DialogTitle>
              <DialogDescription>
                Esta acción eliminará el inventario con ID <strong>{inventoryId}</strong>.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="destructive">
                Eliminar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
