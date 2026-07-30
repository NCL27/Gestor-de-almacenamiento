"use client"

import { useEffect, useMemo, useState } from "react"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MultiSelect } from "@/components/ui/multi-select"
import { getAllFeature } from "@/services/FeatureService"
import { getAllCarModel } from "@/services/carModelService"
import { getAllCondition } from "@/services/ConditionService"
import { postInventory } from "@/services/InventoryService"
import { Plus, Save } from "lucide-react"

export function CreateInventoryDialog() {
  const [open, setOpen] = useState(false)
  const [token, setToken] = useState<string | null>(null)

  // Opciones desde API
  const [features, setFeatures] = useState<any[]>([])
  const [models, setModels] = useState<any[]>([])
  const [conditions, setConditions] = useState<any[]>([])

  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  // Form state
  const [description, setDescription] = useState("")
  const [featuresId, setfeaturesId] = useState<string[]>([])
  const [carModelId, setcarModelId] = useState<string[]>([])
  const [conditionId, setconditionId] = useState<string>("")
  const [stock, setStock] = useState<string>("")
  const [price, setPrice] = useState<string>("")

  // Token
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])

  // Cargar opciones AL ABRIR el diálogo
  useEffect(() => {
    const fetchData = async () => {
      if (!open) return
      try {
        setLoading(true)
        const [f, m, c] = await Promise.all([
          getAllFeature(token ?? undefined),
          getAllCarModel(token ?? undefined),
          getAllCondition(token ?? undefined), 
        ])
        setFeatures(f?.payload ?? [])
        setModels(m?.payload ?? [])
        setConditions(c?.payload ?? [])
      } catch (err) {
        console.error("Error cargando opciones:", err)
        setFeatures([])
        setModels([])
        setConditions([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [open, token])

  const featureOptions = useMemo(
    () => features.map((f: any) => ({ label: f?.abreviation ?? f?.name ?? `#${f?.id}`, value: String(f?.id) })),
    [features]
  )

  const modelOptions = useMemo(() => {
    return models.map((m: any) => {
      let year = ""
      if (m?.releaseYear) {
        const d = new Date(m.releaseYear)
        if (!isNaN(d.getTime())) {
          year = ` (${d.getFullYear()})`
        }
      }
      return {
        label: `${m?.name ?? `Modelo #${m?.id}`}${year}`,
        value: String(m?.id),
      }
    })
  }, [models])

  const conditionOptions = useMemo(
    () => conditions.map((c: any) => ({ label: c?.name ?? c?.abreviation ?? `Condición #${c?.id}`, value: String(c?.id) })),
    [conditions]
  )

  const resetForm = () => {
    setDescription("")
    setfeaturesId([])
    setcarModelId([])
    setconditionId("")
    setStock("")
    setPrice("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validaciones simples
    if (!description.trim()) return
    if (!conditionId) return
    if (featuresId.length === 0) return
    if (carModelId.length === 0) return
    if (!stock || Number.isNaN(Number(stock))) return
    if (!price || Number.isNaN(Number(price))) return

    const payload = {
      description: description.trim(),
      featuresId: featuresId.map(Number),
      carModelId: carModelId.map(Number),
      conditionId: Number(conditionId),
      stock: Number(stock),
      price: Number(price),
    }

    try {
      setSubmitting(true)
      await postInventory(payload as any, token ?? undefined)
      resetForm()
      setOpen(false)
      window.location.reload()
    } catch (err) {
      console.error("Error al crear inventario:", err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) resetForm() }}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Nueva Pieza
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[680px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Agregar al Inventario</DialogTitle>
            <DialogDescription>Completa los datos y guarda la nueva pieza.</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {/* Descripción */}
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="description" className="text-right pt-2">Descripción</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="col-span-3"
                placeholder="Ej: Bomba de agua para Model Y 2020–2023"
                rows={3}
                required
              />
            </div>

            {/* Características (multi) */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Características</Label>
              <div className="col-span-3">
                <MultiSelect
                  options={featureOptions}
                  value={featuresId}
                  onChange={setfeaturesId}
                  placeholder={loading ? "Cargando características..." : "Seleccionar características"}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Modelos (multi) */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Modelos</Label>
              <div className="col-span-3">
                <MultiSelect
                  options={modelOptions}
                  value={carModelId}
                  onChange={setcarModelId}
                  placeholder={loading ? "Cargando modelos..." : "Seleccionar modelos"}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Condición (single) */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Condición</Label>
              <div className="col-span-3">
                <Select
                  value={conditionId}
                  onValueChange={setconditionId}
                  disabled={loading || conditionOptions.length === 0}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={loading ? "Cargando condiciones..." : "Seleccionar condición"} />
                  </SelectTrigger>
                  <SelectContent>
                    {conditionOptions.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Stock y Precio */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="stock" className="text-right">Stock</Label>
              <Input
                id="stock"
                type="number"
                inputMode="numeric"
                min={0}
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="col-span-1"
                required
              />
              <Label htmlFor="price" className="text-right">Precio</Label>
              <Input
                id="price"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="col-span-1"
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={submitting || loading}>
              <Save className="h-4 w-4 mr-2" />
              {submitting ? "Guardando..." : "Guardar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
