"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { formatINR } from "@/lib/currency"

export type TicketFilterValue = {
  query: string
  maxPrice: number
}

type TicketFiltersProps = {
  value: TicketFilterValue
  onChange: (next: TicketFilterValue) => void
  onReset?: () => void
}

export function TicketFilters({ value, onChange, onReset }: TicketFiltersProps) {
  const handleQuery = (q: string) => onChange({ ...value, query: q })
  const handleMax = (p: number) => onChange({ ...value, maxPrice: p })
  const handleReset = () => {
    if (onReset) return onReset()
    onChange({ query: "", maxPrice: 300 })
  }

  return (
    <section aria-label="Filters" className="rounded-xl border border-border bg-card p-3 shadow-sm md:p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="flex items-center gap-2">
          <label htmlFor="q" className="min-w-16 text-sm text-muted-foreground">
            Search
          </label>
          <Input
            id="q"
            placeholder="Event, location..."
            value={value.query}
            onChange={(e) => handleQuery(e.target.value)}
            className="bg-background"
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="price" className="min-w-16 text-sm text-muted-foreground">
            Max Price
          </label>
          <input
            id="price"
            type="range"
            min={0}
            max={300}
            value={value.maxPrice}
            onChange={(e) => handleMax(Number(e.target.value))}
            className={cn(
              "h-2 w-full appearance-none rounded-full bg-muted",
              "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary",
            )}
            aria-valuemin={0}
            aria-valuemax={300}
            aria-valuenow={value.maxPrice}
          />
          <span className="w-20 text-right text-sm tabular-nums text-muted-foreground">
            {formatINR(value.maxPrice)}
          </span>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
            type="button"
            onClick={handleReset}
          >
            Reset
          </Button>
          <Button
            type="button"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => onChange({ ...value })}
          >
            Apply
          </Button>
        </div>
      </div>
    </section>
  )
}
