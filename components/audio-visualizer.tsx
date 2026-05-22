'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

export function AudioVisualizer() {
  const bars = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      height: Math.random() * 60 + 20,
      delay: i * 0.05,
    }))
  }, [])

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl opacity-50" />
      
      {/* Visualizer Container */}
      <div className="relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 overflow-hidden">
        <div className="flex items-end justify-center gap-1 h-32">
          {bars.map((bar) => (
            <motion.div
              key={bar.id}
              className="w-2 rounded-full"
              style={{
                background: `linear-gradient(to top, var(--neon-pink), var(--neon-cyan))`,
              }}
              initial={{ height: 8 }}
              animate={{
                height: [8, bar.height, 8],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: bar.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        
        {/* Track Info Mock */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <motion.div
                className="w-3 h-3 rounded-full bg-background"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </div>
            <div>
              <p className="font-semibold text-foreground">Neon Dreams</p>
              <p className="text-sm text-muted-foreground">AI Generated - Synthwave</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground text-sm">
            <span className="font-mono">2:34</span>
            <span>/</span>
            <span className="font-mono">4:12</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "60%" }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "loop" }}
          />
        </div>
      </div>
    </div>
  )
}
