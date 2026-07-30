"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "@/components/ui/dialog"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Edit } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { putCondition } from "@/services/ConditionService"

type EditConditionDialogWrapperProps = {
  id: number | string
  abreviation: string
  description: string
}

export function EditConditionDialogWrapper({ id, abreviation, description }: EditConditionDialogWrapperProps) {
  const [open, setOpen] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [form, setForm] = useState({ id, abreviation, description })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem("auth")
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setToken(parsed?.jwToken ?? null)
      } catch {}
    }
  }, [])

  useEffect(() => {
    if (!open) return
    setForm({ id, abreviation, description })
  }, [open, id, abreviation, description])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setSubmitting(true)
      await putCondition(form, token ?? undefined)
      setOpen(false)
    } catch (err) {
      console.error("Error editando condición:", err)
    } finally {
      setSubmitting(false)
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
        className="flex items-center cursor-pointer"
      >
        <Edit className="mr-2 h-4 w-4" />
        Editar
      </DropdownMenuItem>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={onSubmit}>
            <DialogHeader>
              <DialogTitle>Editar condición</DialogTitle>
              <DialogDescription>Puedes revisar los datos antes de confirmar la edición.</DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="abrev" className="text-right">Abreviación</Label>
                <Input
                  id="abrev"
                  value={form.abreviation}
                  onChange={(e) => setForm((p) => ({ ...p, abreviation: e.target.value }))}
                  className="col-span-3"
                  required
                />
              </div>

              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="desc" className="text-right pt-2">Descripción</Label>
                <Textarea
                  id="desc"
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  className="col-span-3"
                  rows={3}
                  required
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="destructive" disabled={submitting}>
                Editar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
