"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" aria-label="TicketLite home">
          <div className="h-8 w-8 rounded-lg bg-primary/10 ring-1 ring-primary/20" />
          <span className={cn("text-lg font-semibold text-primary tracking-tight")}>TicketLite</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <Link href="/" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">
            Home
          </Link>
          <Link href="/orders" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">
            My Orders
          </Link>
          <Link href="/tickets/create" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">
            Create Ticket
          </Link>
          <Link href="/login" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">
            Login
          </Link>
        </div>

        <div className="flex md:hidden">
          <Button variant="ghost" className="px-2" aria-label="Menu">
            {/* Simple menu icon */}
            <span className="sr-only">Open Menu</span>
            <svg width="24" height="24" viewBox="0 0 24 24" className="fill-foreground/70">
              <rect x="3" y="6" width="18" height="2" rx="1" />
              <rect x="3" y="11" width="18" height="2" rx="1" />
              <rect x="3" y="16" width="18" height="2" rx="1" />
            </svg>
          </Button>
        </div>
      </nav>
    </header>
  )
}
