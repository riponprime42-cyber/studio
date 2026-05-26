
"use client"

import React from 'react'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Zap, Activity, Globe, Shield } from 'lucide-react'
import { UpgradeButton } from '@/components/upgrade-button'
import { cn } from '@/lib/utils'

export default function PricingPage() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      description: "Perfect for personal projects and small blogs.",
      features: [
        "10 Monitors",
        "5 minute intervals",
        "Email & Discord Alerts",
        "1 Public Status Page",
        "30 Days History"
      ],
      cta: "Current Plan",
      variant: "free"
    },
    {
      name: "Pro",
      price: "$25",
      description: "Advanced monitoring for growing businesses.",
      features: [
        "70 Monitors",
        "1 minute intervals",
        "AI Performance Assistant",
        "SSL Certificate Alerts",
        "3 Public Status Pages",
        "90 Days History",
        "Custom Domains"
      ],
      cta: "Upgrade to Pro",
      variant: "pro",
      popular: true
    },
    {
      name: "Max",
      price: "$100",
      description: "Unlimited power for enterprise infrastructure.",
      features: [
        "Unlimited Monitors",
        "30 second intervals",
        "AI Proactive Advisor",
        "Private Monitoring Agents",
        "Unlimited Status Pages",
        "1 Year History",
        "Priority Support",
        "API Access"
      ],
      cta: "Go Unlimited",
      variant: "max"
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-6 pt-32 pb-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-primary mb-6 animate-float">
            <Zap className="w-3 h-3 fill-primary" />
            <span>SCALABLE INFRASTRUCTURE MONITORING</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-white italic uppercase tracking-tight mb-6">
            Choose Your <span className="text-primary not-italic">Uptime</span> Strategy
          </h1>
          <p className="text-muted-foreground text-lg">
            Whether you're running a personal blog or a global enterprise, we have a monitoring tier designed to keep your systems online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={cn(
                "relative group p-8 md:p-10 rounded-[2.5rem] glass border-white/5 flex flex-col transition-all duration-500 hover:-translate-y-2",
                plan.popular && "border-primary/50 ring-1 ring-primary/50 bg-primary/5"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase py-1 px-4 rounded-full neon-glow">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-white text-sm font-bold uppercase tracking-[0.2em] mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-5xl font-bold font-headline text-white">{plan.price}</span>
                  {plan.variant !== 'free' && <span className="text-muted-foreground text-sm font-medium">/month</span>}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {plan.variant === 'free' ? (
                <Button variant="outline" className="w-full py-6 rounded-2xl border-white/10 text-white/50 cursor-default hover:bg-transparent">
                  Current Plan
                </Button>
              ) : (
                <UpgradeButton 
                  plan={plan.variant as 'pro' | 'max'}
                  className={cn(
                    "w-full py-6 rounded-2xl font-bold uppercase tracking-widest",
                    plan.variant === 'pro' ? "bg-primary hover:bg-primary/90 text-white neon-glow" : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-8">
          <Feature icon={Globe} title="Global Nodes" desc="Check from 12+ regions" />
          <Feature icon={Activity} title="Real-time" desc="Up to 30s intervals" />
          <Feature icon={Shield} title="SSL Monitor" desc="Certificate health checks" />
          <Feature icon={Zap} title="AI Analysis" desc="Smart risk predictions" />
        </div>
      </main>

      <footer className="py-10 border-t border-white/5 bg-background text-center text-[10px] text-muted-foreground font-bold tracking-[0.3em] uppercase">
        © 2024 MONITORIX AI. PRECISION MONITORING.
      </footer>
    </div>
  )
}

function Feature({ icon: Icon, title, desc }: any) {
  return (
    <div className="flex items-center gap-4 p-6 glass rounded-2xl border-white/5">
      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-white font-bold text-sm uppercase tracking-wider">{title}</div>
        <div className="text-muted-foreground text-xs">{desc}</div>
      </div>
    </div>
  )
}
