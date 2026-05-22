'use client'

import { motion } from 'framer-motion'
import { MessageSquare, Sliders, Sparkles, Download } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Describe Your Vision',
    description: 'Tell us what you want to create. A love song? An energetic workout track? A chill lo-fi beat?',
  },
  {
    number: '02',
    icon: Sliders,
    title: 'Customize Your Artist',
    description: 'Choose the singer name, gender, voice style, and genre. Make it uniquely yours.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'AI Generates Everything',
    description: 'Our AI creates lyrics, instrumental, and vocals - a complete, professional song.',
  },
  {
    number: '04',
    icon: Download,
    title: 'Download & Share',
    description: 'Get your song in high quality. Share it, use it, or keep iterating until it\'s perfect.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-foreground">How</span>{' '}
            <span className="text-accent neon-text-cyan">It Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Four simple steps from idea to finished song
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px bg-gradient-to-r from-border to-transparent" />
              )}
              
              <div className="relative">
                {/* Step Number */}
                <div className="text-6xl font-bold text-primary/10 mb-4 font-mono">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="absolute top-2 left-16 w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-2 text-foreground mt-8">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
