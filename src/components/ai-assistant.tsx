"use client"

import React, { useState } from 'react'
import { 
  X, 
  Send, 
  Bot, 
  Sparkles, 
  Zap, 
  AlertTriangle,
  ChevronRight,
  RefreshCcw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { aiPerformanceAssistant } from '@/ai/flows/ai-performance-assistant'
import { cn } from '@/lib/utils'

interface AIAssistantProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export function AIAssistant({ open, setOpen }: AIAssistantProps) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', text: 'Hello! I am Monitorix AI. How can I help optimize your infrastructure today?' }
  ])

  const handleAsk = async () => {
    if (!query.trim()) return
    const userMsg = query
    setMessages(prev => [...prev, { role: 'user', text: userMsg }])
    setQuery('')
    setLoading(true)

    try {
      const res = await aiPerformanceAssistant({ question: userMsg })
      setMessages(prev => [...prev, { role: 'assistant', text: res.answer, recommendations: res.recommendations }])
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: "I'm having trouble processing that right now. Please try again." }])
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-background/95 backdrop-blur-xl border-l border-white/10 z-[60] shadow-2xl flex flex-col animate-in slide-in-from-right-full duration-300">
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center neon-glow">
            <Bot className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="font-headline font-bold text-white uppercase italic">Monitorix <span className="text-primary not-italic">AI</span></h3>
            <div className="flex items-center gap-1 text-[10px] text-green-400 font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Brain Online
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="rounded-full hover:bg-white/5">
          <X className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex flex-col gap-2", msg.role === 'user' ? 'items-end' : 'items-start')}>
            <div className={cn(
              "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed",
              msg.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'glass border-white/5 text-white/90 rounded-tl-none'
            )}>
              {msg.text}
            </div>
            {msg.recommendations && (
              <div className="mt-2 space-y-2 w-full">
                {msg.recommendations.map((rec: string, j: number) => (
                  <div key={j} className="flex items-start gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-xs text-green-400">
                    <Sparkles className="w-3 h-3 shrink-0 mt-0.5" />
                    {rec}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-muted-foreground animate-pulse">
            <RefreshCcw className="w-4 h-4 animate-spin" />
            <span className="text-xs uppercase font-bold tracking-widest">Processing Data...</span>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-white/10 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <QuickAction icon={Zap} label="Analyze Latency" />
          <QuickAction icon={AlertTriangle} label="Predict Risks" />
        </div>
        <div className="relative">
          <Input 
            placeholder="Ask about your performance..." 
            className="bg-white/5 border-white/10 rounded-xl py-6 pr-12"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          />
          <Button 
            size="icon" 
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary rounded-lg"
            onClick={handleAsk}
            disabled={loading}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function QuickAction({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <button className="flex items-center justify-between p-3 rounded-xl glass border-white/5 hover:border-primary/50 text-left transition-all group">
      <div className="flex items-center gap-2">
        <Icon className="w-3 h-3 text-primary" />
        <span className="text-[10px] font-bold text-white uppercase tracking-wider">{label}</span>
      </div>
      <ChevronRight className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
    </button>
  )
}
