import { formatINR } from "@/lib/currency"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SiteNav } from "@/components/site-nav"

type Ticket = {
  id: string
  title: string
  date: string
  location: string
  price: number
  seller: string
  status: "available" | "sold"
  description: string
}

function getTicket(id: string): Ticket {
  // demo data
  return {
    id,
    title: "Indie Music Night",
    date: "Nov 12, 2025 • 7:00 PM",
    location: "Mumbai, IN",
    price: 2999,
    seller: "Siddharth Sharma",
    status: "available",
    description: "A cozy evening of indie performances with local artists. Limited seats for an intimate experience.",
  }
}

export default function TicketDetailsPage({ params }: { params: { id: string } }) {
  const t = getTicket(params.id)

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-8">
        <header className="mb-6">
          <h1 className="text-pretty font-serif text-3xl font-semibold md:text-4xl">{t.title}</h1>
          <p className="mt-2 text-muted-foreground">
            {t.date} • {t.location}
          </p>
        </header>

        <Card className="border-border bg-card">
          <CardContent className="grid gap-6 p-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-4">
              <p className="text-sm leading-relaxed">{t.description}</p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Seller:</span>
                <span className="text-sm font-medium">{t.seller}</span>
              </div>
            </div>

            <aside className="space-y-3 rounded-lg border border-border p-4">
              <div className="text-2xl font-semibold">{formatINR(t.price)}</div>
              <div>
                {t.status === "available" ? (
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Available
                  </span>
                ) : (
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    Sold
                  </span>
                )}
              </div>
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={t.status !== "available"}
              >
                {t.status === "available" ? "Buy Ticket" : "View Ticket"}
              </Button>
              <div className="pt-2 text-xs text-muted-foreground">Secure checkout. No hidden fees.</div>
            </aside>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
