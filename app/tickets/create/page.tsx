"use client"

import type React from "react"

import { useState } from "react"
import { SiteNav } from "@/components/site-nav"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function CreateTicketPage() {
  const [loading, setLoading] = useState(false)

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert("Ticket created successfully (demo)!")
    }, 800)
  }

  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-2xl px-4 pb-16 pt-8">
        <h1 className="font-serif text-3xl font-semibold">Create Ticket</h1>
        <p className="mt-2 text-sm text-muted-foreground">Add your event details below. You can edit later.</p>

        <Card className="mt-6 border-border bg-card">
          <CardContent className="p-6">
            <form className="grid gap-4" onSubmit={onSubmit}>
              <div className="grid gap-2">
                <Label htmlFor="title">Event Name</Label>
                <Input id="title" placeholder="e.g., Indie Music Night" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="date">Date & Time</Label>
                <Input id="date" type="datetime-local" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="City, Country" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price (INR)</Label>
                <Input id="price" type="number" min={0} step={1} placeholder="2999" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="desc">Description</Label>
                <Textarea id="desc" rows={4} placeholder="Tell attendees what to expect..." />
              </div>
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {loading ? "Creating..." : "Create Ticket"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
