"use client"

import type React from "react"

import Link from "next/link"
import { SiteNav } from "@/components/site-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function LoginPage() {
  const [loading, setLoading] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const form = e.target as HTMLFormElement
    const data = {
      email: (form.querySelector('#email') as HTMLInputElement).value,
      password: (form.querySelector('#password') as HTMLInputElement).value,
    }

    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then(async (res) => {
        setLoading(false)
        if (res.ok) {
          alert('Logged in')
          window.location.href = '/'
        } else {
          const err = await res.json().catch(() => ({ error: 'Login failed' }))
          alert(err.error || 'Login failed')
        }
      })
      .catch((err) => {
        setLoading(false)
        console.error(err)
        alert('Login failed')
      })
  }

  return (
    <>
      <SiteNav />
      <main className="mx-auto flex max-w-md flex-col px-4 pb-16 pt-12">
        <h1 className="text-center font-serif text-3xl font-semibold">Welcome back</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Create an account
          </Link>
        </p>

        <Card className="mt-6 border-border bg-card">
          <CardContent className="p-6">
            <form className="grid gap-4" onSubmit={onSubmit}>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="mt-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
