import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { formatINR } from "@/lib/currency"

type TicketStatus = "available" | "sold"

export type TicketCardProps = {
  id?: string
  title: string
  date: string
  price: number
  location?: string
  status?: TicketStatus
  onBuy?: (id?: string) => Promise<void> | void
}

export function TicketCard({ id, title, date, price, location, status = "available", onBuy }: TicketCardProps) {
  const sold = status === "sold"

  return (
    <Card
      className={cn(
        "group h-full overflow-hidden border-border/70 bg-card text-card-foreground transition-shadow hover:shadow-md",
      )}
    >
      <CardHeader className="space-y-1">
        <CardTitle className="text-pretty text-base font-semibold leading-6">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {date}
          {location ? ` • ${location}` : ""}
        </p>
      </CardHeader>
      <CardContent className="flex items-end justify-between">
        <div className="text-2xl font-semibold tracking-tight">{formatINR(price)}</div>
        {sold ? (
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">Sold</span>
        ) : (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Available</span>
        )}
      </CardContent>
      <CardFooter>
        <Button
          variant={sold ? "secondary" : "default"}
          className={cn("w-full", !sold && "bg-primary text-primary-foreground hover:bg-primary/90")}
          disabled={sold}
          onClick={async () => {
            if (!sold && onBuy) await onBuy(id)
          }}
        >
          {sold ? "View" : "Buy"}
        </Button>
      </CardFooter>
    </Card>
  )
}
