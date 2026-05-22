'use client'

import { motion } from 'framer-motion'
import { Music2, Guitar, Mic2, Radio, Disc3, Piano } from 'lucide-react'

const genres = [
  { name: 'Pop', icon: Music2, color: 'from-pink-500 to-rose-500' },
  { name: 'Hip-Hop', icon: Mic2, color: 'from-orange-500 to-amber-500' },
  { name: 'Rock', icon: Guitar, color: 'from-red-500 to-rose-600' },
  { name: 'Electronic', icon: Radio, color: 'from-cyan-500 to-blue-500' },
  { name: 'Lo-Fi', icon: Disc3, color: 'from-purple-500 to-violet-500' },
  { name: 'Jazz', icon: Piano, color: 'from-amber-500 to-yellow-500' },
]

export function GenreShowcase() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-foreground">Create in</span>{' '}
            <span className="text-primary neon-text-pink">Any Genre</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From chart-topping pop to underground hip-hop, our AI masters every style
          </p>
        </motion.div>

        {/* Scrolling Genres */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          
          <motion.div
            className="flex gap-6"
            animate={{ x: [0, -600] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[...genres, ...genres].map((genre, index) => (
              <motion.div
                key={`${genre.name}-${index}`}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex-shrink-0 w-48"
              >
                <div className="relative rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/50 transition-all group cursor-pointer overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${genre.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${genre.color} flex items-center justify-center mb-4`}>
                    <genre.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground">{genre.name}</h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
