
"use client"

import React, { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { MonitorCard } from '@/components/monitor-card'
import { Button } from '@/components/ui/button'
import { 
  LayoutDashboard, 
  Globe, 
  Plus, 
  Search, 
  Filter, 
  Activity, 
  Cpu, 
  Database,
  History,
  Settings,
  Bot,
  Loader2
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { AIAssistant } from '@/components/ai-assistant'
import { AddMonitorDialog } from '@/components/add-monitor-dialog'
import { cn } from '@/lib/utils'
import { useUser, useFirestore, useCollection, useDoc } from '@/firebase'
import { collection, query, orderBy, doc } from 'firebase/firestore'
import { UpgradeButton } from '@/components/upgrade-button'

export default function DashboardPage() {
  const [showAI, setShowAI] = useState(false)
  const [showAddMonitor, setShowAddMonitor] = useState(false)
  const { user, loading: userLoading } = useUser()
  const db = useFirestore()

  const profileRef = useMemo(() => {
    if (!db || !user) return null
    return doc(db, 'users', user.uid)
  }, [db, user])

  const { data: profile } = useDoc(profileRef)

  const monitorsQuery = useMemo(() => {
    if (!db || !user) return null
    return query(
      collection(db, 'users', user.uid, 'monitors'),
      orderBy('createdAt', 'desc')
    )
  }, [db, user])

  const { data: monitors, loading: monitorsLoading } = useCollection(monitorsQuery)

  if (userLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <Navbar />
        <Activity className="w-16 h-16 text-primary mb-6 animate-pulse" />
        <h1 className="text-3xl font-headline font-bold text-white mb-4">Secure Area</h1>
        <p className="text-muted-foreground max-w-md mb-8">Please sign in to access your monitoring dashboard and AI insights.</p>
        <Button size="lg" className="rounded-xl px-8" asChild>
          <a href="/">Return Home</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex container mx-auto px-6 pt-32 pb-10 gap-8">
        <aside className="hidden lg:flex flex-col w-64 gap-2">
          <NavItem icon={LayoutDashboard} label="Overview" active />
          <NavItem icon={Globe} label="Monitors" />
          <NavItem icon={Activity} label="Incidents" count={monitors?.filter((m: any) => m.status === 'down').length || 0} />
          <NavItem icon={History} label="History" />
          <NavItem icon={Database} label="Public Pages" />
          <div className="my-4 border-t border-white/5" />
          <NavItem icon={Settings} label="Settings" />
          <NavItem icon={Bot} label="AI Assistant" onClick={() => setShowAI(true)} />
          
          <div className="mt-auto p-5 rounded-2xl glass border-white/5">
            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-4">Account Status</div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
                ) : (
                  user.displayName?.charAt(0) || 'U'
                )}
              </div>
              <div>
                <div className="text-sm font-bold text-white">
                  {(profile as any)?.subscription === 'pro' ? 'Pro Plan' : 'Free Plan'}
                </div>
                <div className="text-[10px] text-muted-foreground italic">
                  {(profile as any)?.subscription === 'pro' ? 'Lifetime Access' : 'Limited Access'}
                </div>
              </div>
            </div>
            {(profile as any)?.subscription !== 'pro' && (
              <UpgradeButton className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-xs rounded-xl" />
            )}
          </div>
        </aside>

        <main className="flex-1 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard label="Total Monitors" value={monitors?.length.toString() || "0"} trend="+0 this month" icon={Globe} />
            <StatCard 
              label="Active Alerts" 
              value={monitors?.filter((m: any) => m.status !== 'up').length.toString() || "0"} 
              trend={monitors?.some((m: any) => m.status !== 'up') ? "Action Required" : "All Systems Up"} 
              icon={Activity} 
              status={monitors?.some((m: any) => m.status !== 'up') ? 'destructive' : 'success'} 
            />
            <StatCard label="Avg Response" value="152ms" trend="-12ms from last week" icon={Cpu} />
            <StatCard label="Uptime (24h)" value="99.98%" trend="+0.01%" icon={LayoutDashboard} />
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center justify-between glass p-4 rounded-2xl border-white/5">
            <div className="flex flex-1 gap-4 w-full md:w-auto">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search monitors..." className="pl-10 bg-white/5 border-white/10 rounded-xl" />
              </div>
              <Button variant="outline" className="border-white/10 glass rounded-xl"><Filter className="w-4 h-4 mr-2" /> Filters</Button>
            </div>
            <Button 
              onClick={() => setShowAddMonitor(true)}
              className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-6 w-full md:w-auto"
            >
              <Plus className="w-5 h-5 mr-2" /> Add New Monitor
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {monitorsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-48 glass rounded-2xl animate-pulse" />
              ))
            ) : monitors && monitors.length > 0 ? (
              monitors.map((monitor: any) => (
                <MonitorCard 
                  key={monitor.id}
                  id={monitor.id}
                  name={monitor.name} 
                  url={monitor.url} 
                  status={monitor.status} 
                  type={monitor.type}
                  responseTime={monitor.responseTime || 0} 
                  uptime={monitor.uptime || 100} 
                />
              ))
            ) : (
              <div className="col-span-full py-20 flex flex-col items-center justify-center glass rounded-3xl border-dashed border-white/10">
                <Globe className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <h3 className="text-xl font-headline font-bold text-white mb-2">No Monitors Found</h3>
                <p className="text-muted-foreground text-sm mb-6">Start tracking your infrastructure by adding your first monitor.</p>
                <Button onClick={() => setShowAddMonitor(true)} variant="outline" className="rounded-xl border-primary/50 text-primary">
                  <Plus className="w-4 h-4 mr-2" /> Create First Monitor
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>

      <AIAssistant open={showAI} setOpen={setShowAI} />
      <AddMonitorDialog open={showAddMonitor} onOpenChange={setShowAddMonitor} />
    </div>
  )
}

function NavItem({ icon: Icon, label, active, count, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
        active ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-white/5 hover:text-white"
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className={cn("w-5 h-5", active ? "text-white" : "group-hover:text-primary")} />
        <span className="font-medium text-sm">{label}</span>
      </div>
      {count > 0 && <span className="text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded-full">{count}</span>}
    </button>
  )
}

function StatCard({ label, value, trend, icon: Icon, status }: any) {
  return (
    <div className="glass p-6 rounded-2xl border-white/5 group hover:border-primary/30 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
          <Icon className="w-5 h-5" />
        </div>
        <div className={cn(
          "text-[10px] font-bold uppercase", 
          status === 'success' ? 'text-green-400' : 
          status === 'destructive' ? 'text-red-400' : 'text-primary'
        )}>{trend}</div>
      </div>
      <div className="text-2xl font-headline font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-muted-foreground uppercase font-bold tracking-widest">{label}</div>
    </div>
  )
}
