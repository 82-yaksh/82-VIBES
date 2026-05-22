'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Music, FileText, Mic, Wand2, CheckCircle2 } from 'lucide-react'

interface GenerationProgressProps {
  formData: {
    description: string
    mood: string
    genre: string
    singerName: string
    singerGender: 'male' | 'female' | 'neutral'
  }
}

const steps = [
  { id: 'analyzing', label: 'Analyzing your vision', icon: Wand2, duration: 1500 },
  { id: 'lyrics', label: 'Writing lyrics', icon: FileText, duration: 1500 },
  { id: 'music', label: 'Composing music', icon: Music, duration: 1500 },
  { id: 'vocals', label: 'Generating vocals', icon: Mic, duration: 1500 },
]

export function GenerationProgress({ formData }: GenerationProgressProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<string[]>([])

  useEffect(() => {
    const timers: NodeJS.Timeout[] = []
    
    steps.forEach((step, index) => {
      const startDelay = steps.slice(0, index).reduce((acc, s) => acc + s.duration, 0)
      
      // Start step
      timers.push(setTimeout(() => {
        setCurrentStepIndex(index)
      }, startDelay))
      
      // Complete step
      timers.push(setTimeout(() => {
        setCompletedSteps(prev => [...prev, step.id])
      }, startDelay + step.duration))
    })

    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-8 sm:p-12">
      {/* Animation */}
      <div className="relative h-48 mb-8 flex items-center justify-center">
        {/* Pulsing rings */}
        <motion.div
          className="absolute w-32 h-32 rounded-full border-2 border-primary/30"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-32 h-32 rounded-full border-2 border-accent/30"
          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        
        {/* Center icon */}
        <motion.div
          className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <Wand2 className="h-10 w-10 text-white" />
        </motion.div>
      </div>

      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2 text-foreground">Creating Your Song</h2>
        <p className="text-muted-foreground">
          Generating a {formData.genre} track with {formData.mood} vibes
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-4 max-w-md mx-auto">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isActive = index === currentStepIndex
          const isCompleted = completedSteps.includes(step.id)
          
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: isActive || isCompleted ? 1 : 0.5 }}
              className="flex items-center gap-4"
            >
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center transition-colors
                ${isCompleted ? 'bg-primary text-primary-foreground' : 
                  isActive ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}
              `}>
                {isCompleted ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </div>
              
              <div className="flex-1">
                <p className={`font-medium ${isActive || isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {step.label}
                </p>
                {isActive && (
                  <motion.div
                    className="h-1 bg-muted rounded-full mt-2 overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: step.duration / 1000, ease: 'linear' }}
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
