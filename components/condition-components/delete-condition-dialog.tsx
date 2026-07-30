"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { Trash2 } from "lucide-react"
import { deleteCondition } from "@/services/ConditionService"

type DeleteConditionDialogWrapperProps = {
  conditionId: number | string
}

export function DeleteConditionDialogWrapper({ conditionId }: DeleteConditionDialogWrapperProps) {
  const [open, setOpen] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem("auth")
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setToken(parsed?.jwToken ?? null)
      } catch {}
    }
  }, [])

  const handleDelete = async () => {
    try {
      setLoading(true)
      await deleteCondition(Number(conditionId), token ?? undefined)
      setOpen(false)
    } catch (err) {
      console.error("Error eliminando condición:", err)
    } finally {
      setLoading(false)
      window.location.reload()
    }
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
        <Trash2 className="mr-2 h-4 w-4" />
        Eliminar
      </DropdownMenuItem>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>Eliminar condición</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. ¿Seguro que deseas eliminar esta condición?
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Label className="text-sm text-muted-foreground">
              ID: {String(conditionId)}
            </Label>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="button" variant="destructive" onClick={handleDelete} disabled={loading}>
              {loading ? "Eliminando..." : "Eliminar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
