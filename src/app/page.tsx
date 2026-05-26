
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
  Activity,
  Bot,
  Layers,
  ShieldCheck
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { cn } from '@/lib/utils'

export default function HomePage() {
  const dashboardPreview = PlaceHolderImages.find(img => img.id === 'dashboard-preview')

  return (
    <div className="min-h-screen selection:bg-primary/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        {/* Advanced Background effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[10%] left-[10%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[10%] w-[35rem] h-[35rem] bg-secondary/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] [background-image:linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>

        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-[10px] font-bold tracking-[0.2em] text-primary mb-10 animate-float uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen Infrastructure Monitoring
            </div>

            <h1 className="font-headline text-6xl md:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tighter max-w-5xl mx-auto">
              Command Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-pulse neon-text">Digital Nexus</span> With AI Intelligence
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Don't just monitor uptime. Predict failures before they happen with the world's first proactive monitoring engine designed for modern architecture.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-10 py-8 text-xl rounded-2xl neon-glow group" asChild>
                <Link href="/dashboard">
                  Deploy Free Agent <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="glass border-white/10 px-10 py-8 text-xl rounded-2xl hover:bg-white/5" asChild>
                <Link href="/pricing">View Tiers</Link>
              </Button>
            </div>

            {/* Dashboard Showcase with floating layers */}
            <div className="relative w-full max-w-6xl mx-auto group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />
              
              <div className="relative rounded-[2.5rem] overflow-hidden glass border border-white/20 aspect-[16/9] shadow-2xl transition-all duration-700">
                <Image 
                  src={dashboardPreview?.imageUrl || ''} 
                  alt="Monitorix Dashboard Preview"
                  fill
                  className="object-cover opacity-60 scale-100 group-hover:scale-105 transition-transform duration-1000"
                  priority
                  data-ai-hint="dashboard tech"
                />
                
                {/* Floating Premium UI Elements */}
                <div className="absolute top-[15%] -left-[5%] md:left-[5%] p-5 glass rounded-2xl border border-white/10 animate-float shadow-2xl hidden sm:block">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] text-primary font-bold uppercase tracking-widest">AI Status</div>
                      <div className="text-white font-bold">Optimizing...</div>
                    </div>
                  </div>
                  <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-primary animate-pulse" />
                  </div>
                </div>

                <div className="absolute bottom-[20%] -right-[5%] md:right-[5%] p-5 glass rounded-2xl border border-white/10 animate-float [animation-delay:1.5s] shadow-2xl hidden sm:block">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <div className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Security</div>
                      <div className="text-white font-bold">SSL Grade: A+</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase">Next Renewal: 89 Days</div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <div className="w-20 h-20 rounded-full glass border border-white/20 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform bg-white/5">
                      <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                   </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 px-10 py-6 glass rounded-full border border-white/10 text-white/40 text-xs font-bold uppercase tracking-[0.3em] backdrop-blur-3xl hidden md:flex">
                <span>LATENCY: 12ms</span>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <span>UPTIME: 99.999%</span>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <span>ACTIVE NODES: 24</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center text-muted-foreground text-[10px] font-bold uppercase tracking-[0.4em] mb-12">Monitored by elite engineering teams</div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="text-2xl font-bold font-headline italic">TECHCORP</div>
             <div className="text-2xl font-bold font-headline italic"> NEXUS.AI</div>
             <div className="text-2xl font-bold font-headline italic">GLOBALNET</div>
             <div className="text-2xl font-bold font-headline italic">STREAMFLOW</div>
             <div className="text-2xl font-bold font-headline italic">CLOUDCORE</div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 relative overflow-hidden bg-white/[0.01]">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto mb-20">
            <h2 className="font-headline text-5xl md:text-6xl font-bold text-white mb-6 italic uppercase tracking-tighter">Precision Pricing</h2>
            <p className="text-muted-foreground text-lg">Scalable infrastructure demands flexible economic structures. Select your operational range.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {[
              { name: "Starter", price: "$0", desc: "For shadow projects", features: ["10 Monitors", "5 min intervals", "Discord/Slack", "1 Status Page"] },
              { name: "Pro", price: "$25", desc: "For rising empires", features: ["70 Monitors", "1 min intervals", "AI Assistant", "Custom Domains", "3 Status Pages"], popular: true },
              { name: "Max", price: "$100", desc: "For global titans", features: ["Unlimited Monitors", "30s intervals", "Private Agents", "Dedicated Support", "Priority Queue"] },
            ].map((plan, i) => (
              <div key={i} className={cn(
                "group p-10 rounded-[3rem] glass flex flex-col items-center border-white/5 transition-all duration-500 hover:-translate-y-4",
                plan.popular ? "border-primary/50 bg-primary/5 scale-105" : "hover:border-white/20"
              )}>
                {plan.popular && <div className="bg-primary text-white text-[10px] font-bold uppercase py-1.5 px-4 rounded-full mb-6 neon-glow tracking-widest">Operational Choice</div>}
                <div className="text-muted-foreground text-[10px] uppercase font-bold tracking-[0.2em] mb-2">{plan.name}</div>
                <div className="text-sm text-white/60 mb-6 italic">{plan.desc}</div>
                <div className="text-5xl font-headline font-bold text-white mb-10 tracking-tight">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                
                <div className="w-full h-px bg-white/10 mb-10" />

                <ul className="space-y-5 mb-12 w-full">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-4 text-sm text-white/70 justify-center group-hover:text-white transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className={cn(
                  "w-full py-8 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs transition-all",
                  plan.popular ? "bg-primary hover:bg-primary/90 neon-glow" : "bg-white/5 hover:bg-white/10 border border-white/10"
                )} asChild>
                  <Link href="/pricing">Synchronize Plan</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-24">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-8 group">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
                  <Activity className="text-white w-6 h-6" />
                </div>
                <span className="font-headline text-2xl font-bold tracking-tight text-white uppercase italic">
                  Monitorix<span className="text-primary not-italic">AI</span>
                </span>
              </Link>
              <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed font-light">
                Engineering the next generation of infrastructure intelligence. Absolute visibility across your entire digital stack.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer border border-white/10">
                   <div className="w-4 h-4 rounded-full border-2 border-white/40" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer border border-white/10">
                   <div className="w-4 h-4 bg-white/40" />
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 font-headline uppercase tracking-widest text-xs">Infrastructure</h4>
              <ul className="space-y-5 text-muted-foreground text-sm font-medium">
                <li><Link href="/dashboard" className="hover:text-primary transition-all">Command Center</Link></li>
                <li><Link href="/pricing" className="hover:text-primary transition-all">Economic Tiers</Link></li>
                <li><Link href="#" className="hover:text-primary transition-all">Node Integrations</Link></li>
                <li><Link href="#" className="hover:text-primary transition-all">Public Pages</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-8 font-headline uppercase tracking-widest text-xs">Governance</h4>
              <ul className="space-y-5 text-muted-foreground text-sm font-medium">
                <li><Link href="/privacy" className="hover:text-primary transition-all">Privacy Protocol</Link></li>
                <li><Link href="#" className="hover:text-primary transition-all">Service Terms</Link></li>
                <li><Link href="#" className="hover:text-primary transition-all">Trust Report</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-[10px] text-muted-foreground font-bold uppercase tracking-[0.5em]">
            <div>© 2024 MONITORIX AI. CORE SYSTEMS STABLE.</div>
            <div className="flex items-center gap-4">
               <span className="text-green-500">99.999% UPTIME</span>
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
