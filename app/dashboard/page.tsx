"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag, Car, Wrench, Package, ChevronUp } from "lucide-react"
import { Dashboard as fetchDashboard } from "@/services/DashboardService" // ajusta la ruta si difiere

type InventoryPreviewItem = {
  name: string
  models: string
}

type CarModelPreviewItem = {
  carModelId: number
  carModelName: string
  inventoryCount: number
  percentage: number
}

type DashboardPayload = {
  inventoryTotal: number
  brandTotal: number
  modelsTotal: number
  featuresTotal: number
  inventoryPreview: InventoryPreviewItem[]
  carModelPreview: CarModelPreviewItem[]
}

export default function Dashboard() {
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<DashboardPayload | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem("auth")
      if (raw) {
        const parsed = JSON.parse(raw)
        setToken(parsed?.jwToken ?? null)
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const load = async () => {
      if (!token) {
        setLoading(false)
        return
      }
      setLoading(true)
      setError(null)
      try {
        const resp = await fetchDashboard(token)
        const payload: DashboardPayload = resp?.payload
        setData(payload ?? null)
      } catch (e: any) {
        console.error("Error al cargar dashboard:", e)
        setError("No se pudo cargar el dashboard.")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [token])

  const inventoryTotal = data?.inventoryTotal ?? 0
  const brandTotal = data?.brandTotal ?? 0
  const modelsTotal = data?.modelsTotal ?? 0
  const featuresTotal = data?.featuresTotal ?? 0

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardDescription>Total Inventario</CardDescription>
            <CardTitle className="text-3xl">
              {loading ? "—" : inventoryTotal.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center text-green-500">
              <ChevronUp className="h-4 w-4 mr-1" />
              <span className="text-sm font-medium">En tiempo real</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardDescription>Marcas Registradas</CardDescription>
            <CardTitle className="text-3xl">
              {loading ? "—" : brandTotal.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Tag className="h-5 w-5 mr-2 text-blue-600" />
              <span className="text-sm font-medium">Diversidad de proveedores</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardDescription>Modelos de Vehículos</CardDescription>
            <CardTitle className="text-3xl">
              {loading ? "—" : modelsTotal.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Car className="h-5 w-5 mr-2 text-blue-600" />
              <span className="text-sm font-medium">Compatibilidad amplia</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardDescription>Características Disponibles</CardDescription>
            <CardTitle className="text-3xl">
              {loading ? "—" : featuresTotal.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <Wrench className="h-5 w-5 mr-2 text-blue-600" />
              <span className="text-sm font-medium">Clasificación detallada</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Error */}
      {error && (
        <div className="text-sm text-red-600">{error}</div>
      )}

      {/* Lists */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Últimas Adiciones */}
        <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
          <CardHeader>
            <CardTitle>Últimas Adiciones al Inventario</CardTitle>
            <CardDescription>Piezas añadidas recientemente</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3 text-sm text-muted-foreground">Cargando…</div>
            ) : (
              <div className="space-y-4">
                {(data?.inventoryPreview ?? []).map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="flex justify-between items-center border-b pb-2">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.models}</p>
                    </div>
                    <div className="flex space-x-2 items-center">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Nuevo</span>
                      <Package className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
                {(data?.inventoryPreview?.length ?? 0) === 0 && (
                  <p className="text-sm text-muted-foreground">No hay registros recientes.</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Modelos Populares (usa carModelPreview del payload) */}
        <Card className="bg-white dark:bg-zinc-800 border-0 shadow-md">
            <CardHeader>
              <CardTitle>Modelos Populares</CardTitle>
              <CardDescription>Distribución por modelo</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3 text-sm text-muted-foreground">Cargando…</div>
              ) : (
                <div className="space-y-3">
                  {(data?.carModelPreview ?? []).map((m) => {
                    const pct = Math.max(0, Math.min(100, m.percentage ?? 0))
                    return (
                      <div key={m.carModelId} className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium">
                            {m.carModelName}
                          </span>
                          <span className="text-sm text-gray-500">
                            {pct.toFixed(0)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                  {(data?.carModelPreview?.length ?? 0) === 0 && (
                    <p className="text-sm text-muted-foreground">Sin datos de distribución.</p>
                  )}
                </div>
              )}
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
