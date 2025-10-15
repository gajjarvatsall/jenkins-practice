import { SiteNav } from "@/components/site-nav"
import { Button } from "@/components/ui/button"
import { TicketsBrowser } from "@/components/tickets-browser"
import type { TicketCardProps } from "@/components/ticket-card"

const tickets: TicketCardProps[] = [
  {
    title: "Indie Music Night",
    date: "Nov 12, 2025 • 7:00 PM",
    location: "Seattle, WA",
    price: 45,
    status: "available",
  },
  {
    title: "Tech Conference 2025",
    date: "Dec 02, 2025 • 9:00 AM",
    location: "San Francisco, CA",
    price: 129,
    status: "available",
  },
  { title: "City Marathon Expo", date: "Oct 28, 2025 • 10:00 AM", location: "Boston, MA", price: 25, status: "sold" },
  {
    title: "Comedy Night Live",
    date: "Nov 20, 2025 • 8:30 PM",
    location: "Austin, TX",
    price: 39,
    status: "available",
  },
  {
    title: "Art & Wine Fair",
    date: "Nov 23, 2025 • 11:00 AM",
    location: "Portland, OR",
    price: 19,
    status: "available",
  },
  {
    title: "Basketball Finals Qualifier",
    date: "Dec 10, 2025 • 6:00 PM",
    location: "New York, NY",
    price: 95,
    status: "available",
  },
]

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8">
        <section className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h1 className="text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
                Find your next event with ease
              </h1>
              <p className="mt-2 text-pretty text-muted-foreground md:text-base">
                Browse tickets with a clean, friendly design. High contrast for great readability and smooth, delightful
                interactions.
              </p>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-6 text-base">
              Create Ticket
            </Button>
          </div>
        </section>

        <TicketsBrowser tickets={tickets} />
      </main>
    </>
  )
}
