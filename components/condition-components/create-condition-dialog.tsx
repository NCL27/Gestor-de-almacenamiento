"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { postCondition } from "@/services/ConditionService"

export function CreateConditionDialog() {
  const [open, setOpen] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [form, setForm] = useState({ abreviation: "", description: "" })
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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.abreviation.trim() || !form.description.trim()) return
    try {
      setSubmitting(true)
      await postCondition({ ...form }, token ?? undefined)
      setOpen(false)
      setForm({ abreviation: "", description: "" })
      window.location.reload()
    } catch (err) {
      console.error("Error creando condición:", err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Condición
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>Crear condición</DialogTitle>
            <DialogDescription>Agrega una nueva condición para piezas.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="abrev" className="text-right">Abreviación</Label>
              <Input
                id="abrev"
                value={form.abreviation}
                onChange={(e) => setForm((p) => ({ ...p, abreviation: e.target.value }))}
                className="col-span-3"
                placeholder="Ej: 1, 2, 3, NUEVA, USADA..."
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
                placeholder="Ej: Nueva en caja, Usada certificada, Reacondicionada..."
                rows={3}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Guardando..." : "Guardar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
