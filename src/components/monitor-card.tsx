
"use client"

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { MoreHorizontal, ExternalLink, Activity, Clock, ShieldCheck, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { EditMonitorDialog } from '@/components/edit-monitor-dialog'
import { useFirestore, useUser } from '@/firebase'
import { doc, deleteDoc } from 'firebase/firestore'

interface MonitorCardProps {
  id: string
  name: string
  url: string
  status: 'up' | 'down' | 'degraded'
  responseTime: number
  uptime: number
  type: 'website' | 'api' | 'server'
}

export function MonitorCard({ id, name, url, status, responseTime, uptime, type }: MonitorCardProps) {
  const [showEdit, setShowEdit] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const { user } = useUser()
  const db = useFirestore()

  const statusColors = {
    up: 'bg-green-500',
    down: 'bg-red-500',
    degraded: 'bg-yellow-500'
  }

  const handleDelete = () => {
    if (!user || !db) return
    const monitorRef = doc(db, 'users', user.uid, 'monitors', id)
    deleteDoc(monitorRef)
    setShowDelete(false)
  }

  const handleVisit = () => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="group relative">
      <div className={cn(
        "absolute -inset-0.5 rounded-[1.5rem] opacity-0 group-hover:opacity-10 transition duration-500",
        status === 'up' ? "bg-green-500" : status === 'down' ? "bg-red-500" : "bg-yellow-500"
      )} />
      <Card className="relative glass border-white/5 p-6 rounded-[1.25rem] hover:bg-white/[0.03] transition-colors">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="pulse-ring">
              <div className={cn("w-3 h-3 rounded-full relative z-10", statusColors[status])} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-headline group-hover:text-primary transition-colors">{name}</h3>
              <button 
                onClick={handleVisit}
                className="flex items-center gap-2 text-xs text-muted-foreground mt-1 hover:text-primary transition-colors group/link"
              >
                <span className="truncate max-w-[150px]">{url}</span>
                <ExternalLink className="w-3 h-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-white/5 border-white/10 text-[10px] uppercase tracking-wider">{type}</Badge>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white rounded-lg">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="right" className="glass border-white/10">
                <DropdownMenuItem onClick={handleVisit} className="focus:bg-white/5 cursor-pointer text-white">
                  <ExternalLink className="w-4 h-4 mr-2 text-primary" />
                  <span>Visit {type === 'website' ? 'Website' : 'Endpoint'}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowEdit(true)} className="focus:bg-white/5 cursor-pointer text-white">
                  <Edit className="w-4 h-4 mr-2 text-primary" />
                  <span>Edit Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowDelete(true)} className="focus:bg-white/5 cursor-pointer text-red-400 focus:text-red-400">
                  <Trash2 className="w-4 h-4 mr-2" />
                  <span>Delete Monitor</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
          <div>
            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1 flex items-center gap-1">
              <Activity className="w-3 h-3" /> Uptime
            </div>
            <div className="text-xl font-headline font-bold text-white">{uptime}%</div>
          </div>
          <div>
            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3" /> Latency
            </div>
            <div className="text-xl font-headline font-bold text-white">{responseTime}ms</div>
          </div>
          <div>
            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> SSL
            </div>
            <div className="text-sm font-bold text-green-400 mt-1">SECURE</div>
          </div>
        </div>

        <div className="mt-6 h-8 flex items-end gap-[2px]">
          {Array.from({ length: 40 }).map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "w-full h-full rounded-full transition-all duration-500",
                Math.random() > 0.1 ? "bg-primary/20 hover:bg-primary/60" : "bg-red-500/50"
              )} 
              style={{ height: `${Math.random() * 60 + 40}%` }}
            />
          ))}
        </div>
      </Card>

      <EditMonitorDialog 
        open={showEdit} 
        onOpenChange={setShowEdit} 
        monitorId={id}
        defaultValues={{ name, url, type }}
      />

      <AlertDialog open={showDelete} onOpenChange={setShowDelete}>
        <AlertDialogContent className="glass border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white font-headline uppercase italic">Delete <span className="text-red-500">Monitor</span></AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Are you sure you want to stop monitoring {name}? This will permanently delete all historical performance data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl">Confirm Deletion</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
