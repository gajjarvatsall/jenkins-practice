"use client"

import { useMemo, useState, useEffect } from "react"
import { TicketCard, type TicketCardProps } from "@/components/ticket-card"
import { TicketFilters, type TicketFilterValue } from "@/components/ticket-filters"

type Props = {
  tickets: TicketCardProps[]
}

const DEFAULT_FILTERS: TicketFilterValue = {
  query: "",
  maxPrice: 300,
}

export function TicketsBrowser({ tickets }: Props) {
  const [filters, setFilters] = useState<TicketFilterValue>(DEFAULT_FILTERS)
  const [items, setItems] = useState<TicketCardProps[]>(tickets)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // initial fetch from backend to override static props
    async function load() {
      try {
        const res = await fetch('/api/tickets')
        if (res.ok) {
          const json = await res.json()
          setItems(json.tickets || [])
        }
      } catch (err) {
        console.warn('Failed to load tickets', err)
      }
    }
    load()
  }, [])

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    return items.filter((t) => {
      const matchText =
        !q || t.title.toLowerCase().includes(q) || (t.location ? t.location.toLowerCase().includes(q) : false)
      const matchPrice = typeof t.price === "number" ? t.price <= filters.maxPrice : true
      return matchText && matchPrice
    })
  }, [items, filters])

  return (
    <>
      <div className="mb-6">
        <TicketFilters value={filters} onChange={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} />
      </div>

      <section aria-label="Tickets" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length > 0 ? (
          filtered.map((t, i) => (
            <TicketCard
              key={`${t.title}-${i}`}
              {...t}
              onBuy={async (id?: string) => {
                setLoading(true)
                try {
                  const res = await fetch('/api/orders', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify({ ticketId: id || (t as any)._id || null }),
                  })
                  if (res.ok) {
                    // refresh tickets
                    const r = await fetch('/api/tickets')
                    if (r.ok) {
                      const json = await r.json()
                      setItems(json.tickets || [])
                    }
                  } else {
                    const err = await res.json().catch(() => ({ error: 'Order failed' }))
                    alert(err.error || 'Order failed')
                  }
                } catch (err) {
                  console.error(err)
                  alert('Order failed')
                } finally {
                  setLoading(false)
                }
              }}
            />
          ))
        ) : (
          <div className="col-span-full rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
            No tickets match your filters.
          </div>
        )}
      </section>
    </>
  )
}
