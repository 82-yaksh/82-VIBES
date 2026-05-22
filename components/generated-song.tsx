'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Play, 
  Pause, 
  Download, 
  RefreshCw, 
  Share2, 
  Heart,
  SkipBack,
  SkipForward,
  Volume2,
  Library,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface GeneratedSongProps {
  song: {
    title: string
    lyrics: string
    duration: string
    genre: string
    artist: string
  }
  onRegenerate: () => void
  onStartOver: () => void
}

export function GeneratedSong({ song, onRegenerate, onStartOver }: GeneratedSongProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [showLyrics, setShowLyrics] = useState(true)

  const totalDuration = parseInt(song.duration.split(':')[0]) * 60 + parseInt(song.duration.split(':')[1])
  const progress = (currentTime / totalDuration) * 100

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Success Message */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-4">
          <Sparkles className="h-4 w-4" />
          <span>Song Generated Successfully!</span>
        </div>
      </motion.div>

      {/* Player Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
      >
        {/* Album Art / Visualizer */}
        <div className="relative h-64 sm:h-80 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20">
          <div className="absolute inset-0 grid-bg opacity-30" />
          
          {/* Floating Elements */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-primary/20 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-32 h-32 rounded-full bg-accent/20 blur-3xl"
            animate={{ scale: [1.3, 1, 1.3], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />

          {/* Audio Bars */}
          <div className="absolute inset-0 flex items-center justify-center gap-1">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 rounded-full bg-gradient-to-t from-primary to-accent"
                animate={isPlaying ? {
                  height: [20, Math.random() * 60 + 40, 20],
                } : { height: 20 }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  delay: i * 0.05,
                }}
              />
            ))}
          </div>

          {/* Song Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{song.title}</h2>
            <p className="text-muted-foreground mt-1">{song.artist} - {song.genre}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="p-6">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="h-1.5 bg-muted rounded-full overflow-hidden cursor-pointer">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono">
              <span>{formatTime(currentTime)}</span>
              <span>{song.duration}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Previous">
              <SkipBack className="h-6 w-6" />
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-primary-foreground"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 ml-1" />}
            </motion.button>
            <button className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Next">
              <SkipForward className="h-6 w-6" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsLiked(!isLiked)}
              className={isLiked ? 'text-pink-500 border-pink-500/50' : ''}
            >
              <Heart className={`h-4 w-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
              {isLiked ? 'Liked' : 'Like'}
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Link href="/library">
              <Button variant="outline" size="sm">
                <Library className="h-4 w-4 mr-2" />
                Save to Library
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Lyrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
      >
        <button
          onClick={() => setShowLyrics(!showLyrics)}
          className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
        >
          <span className="font-semibold text-foreground">Lyrics</span>
          <motion.span
            animate={{ rotate: showLyrics ? 180 : 0 }}
            className="text-muted-foreground"
          >
            ▼
          </motion.span>
        </button>
        {showLyrics && (
          <div className="p-4 pt-0">
            <pre className="whitespace-pre-wrap font-sans text-sm text-muted-foreground leading-relaxed">
              {song.lyrics}
            </pre>
          </div>
        )}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center gap-4 flex-wrap"
      >
        <Button variant="outline" onClick={onRegenerate} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Regenerate
        </Button>
        <Button variant="outline" onClick={onStartOver} className="gap-2">
          <Sparkles className="h-4 w-4" />
          Create New Song
        </Button>
      </motion.div>
    </div>
  )
}
