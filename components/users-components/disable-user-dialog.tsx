"use client"

import { useEffect, useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { Lock, Unlock } from "lucide-react"
import { DisableUserByEmailAsync } from "@/services/accountService" // ajusta ruta

type ToggleUserLockDialogWrapperProps = {
  email: string
  isLockedOut: boolean
  onToggled?: () => void // opcional si quieres refrescar sin reload
}

export function ToggleUserLockDialogWrapper({
  email,
  isLockedOut,
  onToggled,
}: ToggleUserLockDialogWrapperProps) {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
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
    if (!token) return
    setSubmitting(true)
    try {
      // Suponiendo que tu API espera { email, disabled }
      // donde disabled=true => bloquear; false => desbloquear
      const request = { email, disabled: !isLockedOut }
      await DisableUserByEmailAsync(request, token)
      setOpen(false)
      if (onToggled) {
        onToggled()
      } else {
        window.location.reload()
      }
    } catch (error) {
      console.error("Error al cambiar estado del usuario:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const actionLabel = isLockedOut ? "Habilitar" : "Deshabilitar"
  const confirmTitle = isLockedOut ? "Habilitar usuario" : "Deshabilitar usuario"
  const confirmDesc = isLockedOut
    ? `Se habilitará el acceso del usuario con email ${email}.`
    : `Se deshabilitará el acceso del usuario con email ${email}.`

  return (
    <>
      <DropdownMenuItem
        onSelect={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
        className="flex items-center cursor-pointer"
      >
        {isLockedOut ? (
          <Unlock className="mr-2 h-4 w-4" />
        ) : (
          <Lock className="mr-2 h-4 w-4" />
        )}
        {actionLabel}
      </DropdownMenuItem>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>{confirmTitle}</DialogTitle>
              <DialogDescription>{confirmDesc}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
                Cancelar
              </Button>
              <Button
                type="submit"
                variant={isLockedOut ? "default" : "destructive"}
                disabled={submitting}
              >
                {submitting ? "Procesando..." : actionLabel}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
