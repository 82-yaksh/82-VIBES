'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mic, Music, Sparkles, Headphones, Wand2, Zap, Play } from 'lucide-react'
import { AudioVisualizer } from '@/components/audio-visualizer'
import { FeatureCard } from '@/components/feature-card'
import { GenreShowcase } from '@/components/genre-showcase'
import { HowItWorks } from '@/components/how-it-works'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-8"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Music Generation</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              <span className="text-foreground">Transform Your Ideas Into</span>
              <br />
              <span className="text-primary neon-text-pink">Complete Songs</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-10 text-pretty"
            >
              Describe your vision, choose your artist style, and let AI create 
              professional-quality lyrics, instrumentals, and vocals in seconds.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/create">
                <motion.button
                  className="group relative flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                  <span className="relative text-primary-foreground flex items-center gap-2">
                    Start Creating
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>
              </Link>
              <Link href="/library">
                <motion.button
                  className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Play className="h-5 w-5" />
                  <span>Explore Library</span>
                </motion.button>
              </Link>
            </motion.div>

            {/* Audio Visualizer */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-16"
            >
              <AudioVisualizer />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-foreground">Everything You Need to</span>{' '}
              <span className="text-accent neon-text-cyan">Create Music</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From concept to complete song in minutes, not months
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Wand2}
              title="AI Lyrics Generation"
              description="Describe your theme and mood. Our AI crafts meaningful, rhyming lyrics that tell your story."
              delay={0}
            />
            <FeatureCard
              icon={Music}
              title="Full Instrumental Production"
              description="Professional-quality beats and melodies across any genre, from lo-fi to hard rock."
              delay={0.1}
            />
            <FeatureCard
              icon={Mic}
              title="AI Vocal Synthesis"
              description="Choose from male, female, or unique AI voices. Customize the tone and style."
              delay={0.2}
            />
            <FeatureCard
              icon={Headphones}
              title="Genre Flexibility"
              description="Pop, hip-hop, rock, electronic, country, jazz - generate music in any style."
              delay={0.3}
            />
            <FeatureCard
              icon={Zap}
              title="Instant Generation"
              description="Full songs generated in under 60 seconds. No waiting, no complexity."
              delay={0.4}
            />
            <FeatureCard
              icon={Sparkles}
              title="Custom Artist Personas"
              description="Create your own virtual artist with a custom name, voice, and signature style."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Genre Showcase */}
      <GenreShowcase />

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative px-8 py-16 sm:px-16 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-pretty">
                Ready to Create Your First Song?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                No musical experience needed. Just describe what you want, and let AI do the rest.
              </p>
              <Link href="/create">
                <motion.button
                  className="group relative flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg overflow-hidden mx-auto"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent" />
                  <span className="relative text-primary-foreground flex items-center gap-2">
                    Generate Your Song
                    <Sparkles className="h-5 w-5" />
                  </span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
