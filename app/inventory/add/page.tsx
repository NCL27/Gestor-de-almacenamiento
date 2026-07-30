"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MultiSelect } from "@/components/ui/multi-select"
import { getAllFeature } from "@/services/FeatureService"
import { getAllCarModel } from "@/services/carModelService"
import { getAllCondition } from "@/services/ConditionService"
import { postInventory } from "@/services/InventoryService"
import { ArrowLeft, Save } from "lucide-react"

export default function AddInventoryPage() {
  const router = useRouter()

  const [token, setToken] = useState<string | null>(null)

  const [features, setFeatures] = useState<any[]>([])
  const [models, setModels] = useState<any[]>([])
  const [conditions, setConditions] = useState<any[]>([])

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [description, setDescription] = useState("")
  const [featureIds, setFeatureIds] = useState<string[]>([])
  const [carModelIds, setCarModelIds] = useState<string[]>([])
  const [conditionId, setConditionId] = useState<string>("")
  const [stock, setStock] = useState<string>("")
  const [price, setPrice] = useState<string>("")

  useEffect(() => {
    const storedAuth = localStorage.getItem("auth")
    if (storedAuth) {
      const parsed = JSON.parse(storedAuth)
      setToken(parsed.jwToken)
    }
  }, [])

  useEffect(() => {
    const fetchData = async () => {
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
  }, [token])

  const featureOptions = useMemo(
    () => features.map((f: any) => ({ label: f?.abreviation ?? f?.name ?? `#${f?.id}`, value: String(f?.id) })),
    [features]
  )

  const modelOptions = useMemo(
    () => models.map((m: any) => ({ label: m?.name ?? `Modelo #${m?.id}`, value: String(m?.id) })),
    [models]
  )

  const conditionOptions = useMemo(
    () => conditions.map((c: any) => ({ label: c?.name ?? c?.abreviation ?? `Condición #${c?.id}`, value: String(c?.id) })),
    [conditions]
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validaciones simples
    if (!description.trim()) return
    if (!conditionId) return
    if (featureIds.length === 0) return
    if (carModelIds.length === 0) return
    if (!stock || Number.isNaN(Number(stock))) return
    if (!price || Number.isNaN(Number(price))) return

    const payload: any = {
      description: description.trim(),
      featureIds: featureIds.map(Number),
      carModelIds: carModelIds.map(Number),
      conditionId: Number(conditionId),
      stock: Number(stock),
      price: Number(price),
    }

    try {
      setSubmitting(true)
      await postInventory(payload, token ?? undefined)
      router.push("/inventory")
    } catch (err) {
      console.error("Error al crear inventario:", err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={() => router.back()} className="px-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
        <h1 className="text-2xl font-semibold">Agregar al Inventario</h1>
      </div>

      <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="grid gap-6">
            {/* Descripción */}
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                placeholder="Ej. Bomba de agua para Model Y 2020–2023"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                required
              />
            </div>

            {/* Características (multi) */}
            <div className="grid gap-2">
              <Label>Características</Label>
              <MultiSelect
                options={featureOptions}
                value={featureIds}
                onChange={setFeatureIds}
                placeholder={loading ? "Cargando características..." : "Seleccionar características"}
                disabled={loading}
              />
            </div>

            {/* Modelos (multi) */}
            <div className="grid gap-2">
              <Label>Modelos</Label>
              <MultiSelect
                options={modelOptions}
                value={carModelIds}
                onChange={setCarModelIds}
                placeholder={loading ? "Cargando modelos..." : "Seleccionar modelos"}
                disabled={loading}
              />
            </div>

            {/* Condición (single) */}
            <div className="grid gap-2">
              <Label>Condición</Label>
              <Select
                value={conditionId}
                onValueChange={setConditionId}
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

            {/* Stock y Precio */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Precio</Label>
                <Input
                  id="price"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Acciones */}
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => router.push("/inventory")}>
                Cancelar
              </Button>
              <Button type="submit" disabled={submitting || loading}>
                <Save className="h-4 w-4 mr-2" />
                {submitting ? "Guardando..." : "Guardar"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
