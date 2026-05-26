
"use client"

import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useFirestore, useUser } from '@/firebase'
import { doc, updateDoc } from 'firebase/firestore'
import { Globe, Zap, Server, Loader2 } from 'lucide-react'

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  url: z.string().url('Please enter a valid URL'),
  type: z.enum(['website', 'api', 'server']),
})

interface EditMonitorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  monitorId: string
  defaultValues: {
    name: string
    url: string
    type: 'website' | 'api' | 'server'
  }
}

export function EditMonitorDialog({ open, onOpenChange, monitorId, defaultValues }: EditMonitorDialogProps) {
  const { user } = useUser()
  const db = useFirestore()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  })

  // Update form if defaultValues change
  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user || !db) return

    setIsSubmitting(true)
    
    const monitorRef = doc(db, 'users', user.uid, 'monitors', monitorId)
    
    updateDoc(monitorRef, {
      ...values,
    }).then(() => {
      onOpenChange(false)
    }).finally(() => {
      setIsSubmitting(false)
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass border-white/10 sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-headline font-bold text-white uppercase italic">
            Edit <span className="text-primary">Monitor</span>
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Update your monitoring settings for this endpoint.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Friendly Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. My Awesome API" className="bg-white/5 border-white/10 rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">URL / Endpoint</FormLabel>
                  <FormControl>
                    <Input placeholder="https://api.example.com/health" className="bg-white/5 border-white/10 rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Monitor Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-white/5 border-white/10 rounded-xl">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="glass border-white/10">
                      <SelectItem value="website" className="focus:bg-primary/20">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-primary" />
                          <span>Website</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="api" className="focus:bg-primary/20">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-primary" />
                          <span>API Endpoint</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="server" className="focus:bg-primary/20">
                        <div className="flex items-center gap-2">
                          <Server className="w-4 h-4 text-primary" />
                          <span>Server IP</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="sm:justify-start pt-4">
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-xl py-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating Agent...
                  </>
                ) : (
                  'Save Changes'
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
