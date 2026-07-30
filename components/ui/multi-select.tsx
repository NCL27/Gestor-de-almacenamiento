"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command"
import { Check, ChevronDown, X } from "lucide-react"
import { cn } from "@/lib/utils"

type Option = { label: string; value: string }

type MultiSelectProps = {
  options: Option[]
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  emptyText?: string
  disabled?: boolean
  className?: string
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = "Seleccionar...",
  emptyText = "Sin resultados",
  disabled,
  className,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)
  const selectedSet = new Set(value)

  const toggle = (val: string) => {
    const next = new Set(selectedSet)
    next.has(val) ? next.delete(val) : next.add(val)
    onChange([...next])
  }

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation()
    onChange([])
  }

  const selectedLabels =
    value
      .map(v => options.find(o => o.value === v)?.label)
      .filter(Boolean) as string[]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn("justify-between w-full md:w-[260px]", className)}
        >
          <div className="flex items-center gap-2 truncate">
            {selectedLabels.length === 0 ? (
              <span className="text-muted-foreground">{placeholder}</span>
            ) : (
              <div className="flex gap-1 flex-wrap">
                {selectedLabels.slice(0, 2).map((l) => (
                  <Badge key={l} variant="secondary" className="max-w-[110px] truncate">{l}</Badge>
                ))}
                {selectedLabels.length > 2 && (
                  <Badge variant="secondary">+{selectedLabels.length - 2}</Badge>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {selectedLabels.length > 0 && (
              <X
                className="h-4 w-4 text-muted-foreground hover:text-foreground"
                onClick={clearAll}
              />
            )}
            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-0">
        <Command shouldFilter={false}>
          <CommandInput placeholder="Buscar..." />
          <CommandEmpty>{emptyText}</CommandEmpty>
          <CommandGroup className="max-h-60 overflow-auto">
            {options.map((opt) => {
              const selected = selectedSet.has(opt.value)
              return (
                <CommandItem
                  key={opt.value}
                  onSelect={() => toggle(opt.value)}
                  className="cursor-pointer"
                >
                  <Check className={cn("mr-2 h-4 w-4", selected ? "opacity-100" : "opacity-0")} />
                  {opt.label}
                </CommandItem>
              )
            })}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
