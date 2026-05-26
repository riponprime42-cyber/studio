"use client"

import React from 'react'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { 
  Shield, 
  Zap, 
  BarChart3, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Bell, 
  Activity
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { cn } from '@/lib/utils'

export default function HomePage() {
  const dashboardPreview = PlaceHolderImages.find(img => img.id === 'dashboard-preview')

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] -z-10" />

        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-xs font-semibold text-primary mb-8 animate-float">
            <Zap className="w-3 h-3 fill-primary" />
            <span>AI-POWERED MONITORING ENGINE v2.5</span>
          </div>

          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight max-w-4xl mx-auto">
            Monitor Your Website 24/7 With <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">AI-Powered</span> Uptime Tracking
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Real-time monitoring, instant alerts, beautiful analytics, and lightning-fast performance monitoring for websites, APIs, and servers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-7 text-lg rounded-2xl neon-glow" asChild>
              <Link href="/dashboard">
                Start Monitoring Free <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="glass border-white/10 px-8 py-7 text-lg rounded-2xl hover:bg-white/5">
              Live Demo
            </Button>
          </div>

          {/* Dashboard Preview Component */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-[2.5rem] blur opacity-30 animate-pulse" />
            <div className="relative rounded-3xl overflow-hidden glass border border-white/20 aspect-video group">
              <Image 
                src={dashboardPreview?.imageUrl || ''} 
                alt="Dashboard Preview"
                fill
                className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
                data-ai-hint="dashboard tech"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              
              {/* Floating Dashboard Elements */}
              <div className="absolute top-10 left-10 p-4 glass rounded-2xl border border-white/10 animate-float">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">System Status: Online</span>
                </div>
                <div className="text-2xl font-headline font-bold text-white">99.99%</div>
                <div className="text-[10px] text-muted-foreground uppercase">Global Uptime</div>
              </div>

              <div className="absolute bottom-10 right-10 p-4 glass rounded-2xl border border-white/10 animate-float [animation-delay:2s]">
                <Activity className="w-12 h-12 text-primary mb-2" />
                <div className="text-sm font-bold text-white">Live Ping: 24ms</div>
                <div className="text-[10px] text-muted-foreground uppercase">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background/50 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4 italic uppercase">Built for Modern Tech Stacks</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to keep your infrastructure alive and high-performing.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "Global Checks", desc: "Monitor from 12+ regions worldwide to ensure low latency for every user." },
              { icon: Shield, title: "SSL Monitoring", desc: "Get notified before certificates expire. Automated checks every 6 hours." },
              { icon: Cpu, title: "Server Health", desc: "Track CPU, RAM, and Disk usage via our lightweight binary agent." },
              { icon: Zap, title: "API Validation", desc: "Test complex API workflows with custom headers and JSON validation." },
              { icon: Bell, title: "Instant Alerts", desc: "Connect Slack, Discord, Telegram, or custom webhooks in seconds." },
              { icon: BarChart3, title: "AI Analytics", desc: "Predictive downtime detection and performance optimization tips." },
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-3xl glass border-white/5 hover:border-primary/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 font-headline">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-16 italic uppercase">Scale your Uptime</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Starter", price: "$0", features: ["10 Monitors", "5 min intervals", "Discord/Slack", "1 Status Page"] },
              { name: "Pro", price: "$29", features: ["50 Monitors", "1 min intervals", "AI Assistant", "Custom Domains", "5 Status Pages"], popular: true },
              { name: "Enterprise", price: "Custom", features: ["Unlimited Monitors", "30s intervals", "Private Agents", "Dedicated Support"] },
            ].map((plan, i) => (
              <div key={i} className={cn(
                "p-10 rounded-3xl glass flex flex-col items-center border-white/5 transition-transform hover:-translate-y-2",
                plan.popular && "border-primary/50 ring-1 ring-primary/50 scale-105"
              )}>
                {plan.popular && <div className="bg-primary text-white text-[10px] font-bold uppercase py-1 px-3 rounded-full mb-4">Most Popular</div>}
                <div className="text-muted-foreground text-sm uppercase font-bold tracking-widest mb-2">{plan.name}</div>
                <div className="text-4xl font-headline font-bold text-white mb-8">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                <ul className="space-y-4 mb-10 w-full">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-white/70 justify-center">
                      <CheckCircle2Icon className="w-4 h-4 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className={cn(
                  "w-full py-6 rounded-xl font-bold uppercase tracking-wider",
                  plan.popular ? "bg-primary hover:bg-primary/90" : "bg-white/5 hover:bg-white/10"
                )}>
                  Choose Plan
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center neon-glow">
                  <Activity className="text-white w-5 h-5" />
                </div>
                <span className="font-headline text-xl font-bold tracking-tight text-white uppercase italic">
                  Monitorix<span className="text-primary not-italic">AI</span>
                </span>
              </Link>
              <p className="text-muted-foreground max-w-sm mb-6">
                Revolutionizing infrastructure monitoring with zero-latency checks and predictive intelligence.
              </p>
              <div className="flex gap-4">
                {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-xl glass border-white/5 hover:border-primary/50 transition-colors flex items-center justify-center cursor-pointer"><Zap className="w-4 h-4 text-primary" /></div>)}
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 font-headline">Product</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><Link href="#" className="hover:text-primary transition-colors">Uptime</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Status Pages</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Integrations</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 font-headline">Company</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 font-headline">Legal</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5 text-xs text-muted-foreground font-medium uppercase tracking-widest">
            <div>© 2024 MONITORIX AI. ALL SYSTEMS OPERATIONAL.</div>
            <div className="flex gap-8">
              <span>SERVER TIME: 14:23:01 UTC</span>
              <span className="text-primary">LATENCY: 4MS</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function CheckCircle2Icon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  )
}
