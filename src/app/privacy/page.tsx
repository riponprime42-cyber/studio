"use client"

import React from 'react'
import { Navbar } from '@/components/navbar'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-6 pt-32 pb-20 max-w-4xl">
        <Button variant="ghost" asChild className="mb-8 hover:bg-white/5 group">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to Home
          </Link>
        </Button>
        
        <div className="glass p-8 md:p-12 rounded-3xl border-white/5 space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-white italic uppercase tracking-tight">Privacy Policy</h1>
            <p className="text-primary font-bold tracking-widest uppercase text-xs">Effective Date: May 26, 2026</p>
          </div>

          <div className="text-muted-foreground space-y-10 leading-relaxed">
            <section className="space-y-4">
              <p className="text-lg text-white/80">
                Welcome to Monitorix AI. Your privacy is important to us. This Privacy Policy explains how Monitorix AI collects, uses, stores, and protects your information when you use our website, dashboard, uptime monitoring services, APIs, and related features.
              </p>
              <p>By using Monitorix AI, you agree to the practices described in this Privacy Policy.</p>
            </section>

            <section className="space-y-6">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">1. Information We Collect</h2>
              <div className="grid gap-6">
                <div>
                  <h3 className="text-white font-semibold mb-2">A. Account Information</h3>
                  <p>When you sign in using Google Authentication, we may collect: Full name, Email address, Google profile picture, Google account ID, and Authentication tokens. Monitorix AI does not support email/password registration.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">B. Monitoring Data</h3>
                  <p>When you create monitors, we may collect: Website URLs, API endpoints, Server IP addresses, SSL certificate information, Response times, HTTP status codes, Uptime and downtime logs, and Incident history.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">C. Device & Usage Information</h3>
                  <p>We may automatically collect: IP address, Browser type, Device type, Operating system, Country or region, Session activity, Dashboard interactions, and Error logs.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">D. Cookies & Tracking Technologies</h3>
                  <p>Monitorix AI uses cookies to keep users signed in, improve performance, remember preferences, analyze traffic, and enhance security. You can disable cookies through your browser settings.</p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">2. How We Use Your Information</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                {[
                  "Provide uptime monitoring services",
                  "Authenticate users securely",
                  "Send downtime and recovery alerts",
                  "Improve system performance",
                  "Generate analytics and AI insights",
                  "Prevent abuse and fraud",
                  "Maintain platform security",
                  "Respond to support requests"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">3. Google Authentication</h2>
              <p>Monitorix AI uses Google Sign-In through Firebase Authentication. By signing in with Google, you authorize Monitorix AI to access basic profile information associated with your Google account. We do not access your Google password, Gmail content, Google Drive files, or personal contacts.</p>
              <div className="flex gap-4 text-xs font-bold text-primary uppercase">
                <a href="https://policies.google.com" target="_blank" rel="noopener noreferrer" className="hover:underline">policies.google.com</a>
                <a href="https://firebase.google.com" target="_blank" rel="noopener noreferrer" className="hover:underline">firebase.google.com</a>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">4. Monitoring & Alert Data</h2>
              <p>Monitorix AI continuously checks websites, APIs, and servers that users configure. Collected monitoring data is used solely for monitoring functionality and analytics.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">5. Notifications & Alerts</h2>
              <p>If enabled, Monitorix AI may send alerts through Telegram, Discord, Slack, Browser notifications, or Webhooks. Users control notification settings inside the dashboard.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">6. Data Sharing</h2>
              <p>We do not sell personal information. We may share limited information with trusted third-party providers necessary to operate the service, including cloud hosting, analytics, authentication, and notification delivery services.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">7. Data Security</h2>
              <p>Monitorix AI implements industry-standard security measures including HTTPS encryption, Firebase Authentication, Firestore security rules, rate limiting, and API protection. However, no internet-based service can guarantee absolute security.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">8. Data Retention</h2>
              <p>We retain information while your account remains active, as necessary to provide services, and for security and legal compliance. Users may request account deletion at any time.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">9. User Rights</h2>
              <p>Depending on your location, you may have rights to access, correct, or delete your data, export monitoring information, or restrict certain processing activities.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">10. Third-Party Services</h2>
              <p>Monitorix AI integrates with third-party platforms like Google, Firebase, Cloudflare, Discord, Slack, and Telegram. These services maintain their own privacy policies.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">11. Children’s Privacy</h2>
              <p>Monitorix AI is not intended for children under 13 years old. We do not knowingly collect personal information from children.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">12. International Data Transfers</h2>
              <p>Your information may be processed and stored on servers located in different countries depending on infrastructure providers and cloud hosting services.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">13. Changes to This Privacy Policy</h2>
              <p>Monitorix AI may update this Privacy Policy periodically. Changes become effective immediately after posting the updated version on the website.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">14. Contact Information</h2>
              <p>If you have questions about this Privacy Policy, contact Monitorix AI Support at <span className="text-primary font-semibold">support@monitorixai.com</span>.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-white font-headline uppercase italic border-l-2 border-primary pl-4">15. Consent</h2>
              <p>By using Monitorix AI, you consent to this Privacy Policy and agree to its terms.</p>
            </section>
          </div>
        </div>
      </main>

      <footer className="py-10 border-t border-white/5 bg-background text-center text-[10px] text-muted-foreground font-bold tracking-widest uppercase">
        © 2024 MONITORIX AI. ALL SYSTEMS OPERATIONAL.
      </footer>
    </div>
  )
}
