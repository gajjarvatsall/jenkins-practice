import Link from "next/link"
import { SiteNav } from "@/components/site-nav"
import { Card, CardContent } from "@/components/ui/card"
import { formatINR } from "@/lib/currency"

const orders = [
  { id: "ORD-1001", ticket: "Indie Music Night", date: "2025-11-12", amount: 2999, status: "Paid" },
  { id: "ORD-1002", ticket: "Tech Conference", date: "2025-12-02", amount: 12999, status: "Unpaid" },
  { id: "ORD-1003", ticket: "Comedy Night Live", date: "2025-11-20", amount: 1999, status: "Paid" },
]

export default function OrdersPage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-8">
        <h1 className="font-serif text-3xl font-semibold">My Orders</h1>
        <Card className="mt-6 border-border bg-card">
          <CardContent className="p-0">
            <div role="table" className="grid">
              <div
                role="row"
                className="grid grid-cols-5 border-b border-border/80 px-4 py-3 text-sm text-muted-foreground"
              >
                <div role="columnheader">Order</div>
                <div role="columnheader">Ticket</div>
                <div role="columnheader">Date</div>
                <div role="columnheader">Amount</div>
                <div role="columnheader" className="text-right">
                  Action
                </div>
              </div>
              {orders.map((o) => (
                <div
                  key={o.id}
                  role="row"
                  className="grid grid-cols-5 items-center border-b border-border/50 px-4 py-4"
                >
                  <div role="cell" className="font-medium">
                    {o.id}
                  </div>
                  <div role="cell">{o.ticket}</div>
                  <div role="cell" className="text-sm text-muted-foreground">
                    {o.date}
                  </div>
                  <div role="cell" className="font-medium">
                    {formatINR(o.amount)}
                  </div>
                  <div role="cell" className="text-right">
                    <Link href={`/orders/${encodeURIComponent(o.id)}`} className="text-primary hover:underline">
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
