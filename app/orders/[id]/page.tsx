import Link from "next/link"
import { SiteNav } from "@/components/site-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatINR } from "@/lib/currency"

function getOrder(id: string) {
  const unpaid = id.endsWith("2")
  return {
    id,
    ticket: "Tech Conference 2025",
    date: "2025-12-02",
    amount: 12999,
    status: unpaid ? "Unpaid" : "Paid",
  }
}

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const o = getOrder(params.id)
  const paid = o.status === "Paid"

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8">
        <h1 className="font-serif text-3xl font-semibold">Order Details</h1>
        <Card className="mt-6 border-border bg-card">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Order</div>
              <div className="font-medium">{o.id}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Ticket</div>
              <div className="font-medium">{o.ticket}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Date</div>
              <div className="font-medium">{o.date}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Amount</div>
              <div className="font-semibold">{formatINR(o.amount)}</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Payment</div>
              <div>
                {paid ? (
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Payment Successful
                  </span>
                ) : (
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent-foreground">
                    Unpaid
                  </span>
                )}
              </div>
            </div>

            <div className="pt-4">
              {paid ? (
                <div className="rounded-lg border border-border p-4 text-sm">
                  <div className="mb-2 flex items-center gap-2 font-medium">
                    <svg width="18" height="18" viewBox="0 0 24 24" className="fill-primary">
                      <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    Payment confirmed
                  </div>
                  Your ticket is ready.{" "}
                  <Link href="/" className="text-primary hover:underline">
                    Browse more events
                  </Link>
                  .
                </div>
              ) : (
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Continue to Confirmation
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
