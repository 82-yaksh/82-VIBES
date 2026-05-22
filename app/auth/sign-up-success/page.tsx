'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Music, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="neon-grid" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      {/* Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/20 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, delay: 2 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl p-8 shadow-2xl">
          {/* Glow Effect */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/50 via-transparent to-accent/50 opacity-50 blur-sm" />
          
          <div className="relative text-center">
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
              className="mx-auto mb-6 relative"
            >
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 mx-auto">
                <div className="absolute inset-0 rounded-full bg-primary/30 blur-lg animate-pulse" />
                <Mail className="relative h-10 w-10 text-primary" />
              </div>
            </motion.div>

            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                <Music className="h-4 w-4 text-primary" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-primary neon-text-pink">82</span>
                <span className="text-foreground ml-1">Vibes</span>
              </span>
            </Link>

            {/* Content */}
            <h1 className="text-2xl font-bold text-foreground mb-3">Check Your Email</h1>
            <p className="text-muted-foreground mb-8">
              {"We've sent you a confirmation link. Please check your email to verify your account before signing in."}
            </p>

            {/* Action */}
            <Link href="/auth/login">
              <Button className="w-full h-12 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[gradient-shift_3s_linear_infinite]" />
                <span className="relative flex items-center justify-center gap-2 text-primary-foreground font-semibold">
                  Go to Login
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
