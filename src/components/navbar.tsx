"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Activity, LogOut, User, Menu, X, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // Mock for now

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
      isScrolled ? "bg-background/80 backdrop-blur-md border-white/10 py-3" : "py-6"
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tight text-white uppercase italic">
            Monitorix<span className="text-primary not-italic">AI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Features</Link>
          <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Pricing</Link>
          <Link href="/docs" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Docs</Link>
          
          <div className="h-6 w-px bg-white/10" />

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" className="text-sm">Dashboard</Button>
              </Link>
              <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-white/5">
                <User className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-sm" onClick={() => setIsLoggedIn(true)}>Log in</Button>
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold neon-glow shadow-lg px-6 rounded-full" onClick={() => setIsLoggedIn(true)}>
                Start Free
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 p-6 flex flex-col gap-4 animate-in slide-in-from-top-4">
          <Link href="/features" className="text-lg font-medium text-white">Features</Link>
          <Link href="/pricing" className="text-lg font-medium text-white">Pricing</Link>
          <Link href="/docs" className="text-lg font-medium text-white">Docs</Link>
          <hr className="border-white/10" />
          <Button className="w-full bg-primary" onClick={() => setIsLoggedIn(true)}>Sign In with Google</Button>
        </div>
      )}
    </nav>
  )
}
