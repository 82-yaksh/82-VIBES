'use client'

import { motion } from 'framer-motion'
import { Play, Pause, Heart, Clock, MoreHorizontal } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface Song {
  id: string
  title: string
  artist: string
  genre: string
  duration: string
  mood: string
  createdAt: string
  plays: number
  liked: boolean
}

interface SongCardProps {
  song: Song
  viewMode: 'grid' | 'list'
  isPlaying: boolean
  onTogglePlay: () => void
  onToggleLike: () => void
  delay?: number
}

const genreColors: Record<string, string> = {
  'Pop': 'from-pink-500 to-rose-500',
  'Hip-Hop': 'from-orange-500 to-amber-500',
  'Rock': 'from-red-500 to-rose-600',
  'Electronic': 'from-cyan-500 to-blue-500',
  'R&B': 'from-purple-500 to-violet-500',
  'Lo-Fi': 'from-teal-500 to-emerald-500',
  'Jazz': 'from-amber-500 to-yellow-500',
}

export function SongCard({ 
  song, 
  viewMode, 
  isPlaying, 
  onTogglePlay, 
  onToggleLike,
  delay = 0 
}: SongCardProps) {
  const gradientColor = genreColors[song.genre] || 'from-primary to-accent'

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        className="group relative flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all"
      >
        {/* Play Button / Album Art */}
        <div className="relative flex-shrink-0">
          <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${gradientColor} flex items-center justify-center`}>
            <button
              onClick={onTogglePlay}
              className="w-full h-full flex items-center justify-center text-white"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </button>
            {isPlaying && (
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/50 to-accent/50 animate-pulse" />
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <Link href={`/song/${song.id}`}>
            <h3 className="font-semibold text-foreground truncate hover:text-primary transition-colors">
              {song.title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
        </div>

        {/* Genre Tag */}
        <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
          {song.genre}
        </span>

        {/* Duration */}
        <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          {song.duration}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleLike}
            className={cn(
              "p-2 rounded-full transition-colors",
              song.liked ? "text-pink-500" : "text-muted-foreground hover:text-foreground"
            )}
            aria-label={song.liked ? "Unlike" : "Like"}
          >
            <Heart className={cn("h-5 w-5", song.liked && "fill-current")} />
          </button>
          <button 
            className="p-2 rounded-full text-muted-foreground hover:text-foreground transition-colors"
            aria-label="More options"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </motion.div>
    )
  }

  // Grid View
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
      className="group relative rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden hover:border-primary/50 transition-all"
    >
      {/* Album Art */}
      <div className={`relative h-40 bg-gradient-to-br ${gradientColor}`}>
        <div className="absolute inset-0 grid-bg opacity-20" />
        
        {/* Play Button */}
        <motion.button
          onClick={onTogglePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors"
          whileTap={{ scale: 0.95 }}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isPlaying ? { scale: 1, opacity: 1 } : {}}
            whileHover={{ scale: 1, opacity: 1 }}
            className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg"
          >
            {isPlaying ? (
              <Pause className="h-6 w-6 text-gray-900" />
            ) : (
              <Play className="h-6 w-6 text-gray-900 ml-1" />
            )}
          </motion.div>
        </motion.button>

        {/* Playing Indicator */}
        {isPlaying && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-white rounded-full"
                animate={{ height: [8, 16, 8] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        )}

        {/* Like Button */}
        <button
          onClick={onToggleLike}
          className={cn(
            "absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm transition-all",
            song.liked 
              ? "bg-pink-500/20 text-pink-500" 
              : "bg-black/20 text-white opacity-0 group-hover:opacity-100"
          )}
          aria-label={song.liked ? "Unlike" : "Like"}
        >
          <Heart className={cn("h-4 w-4", song.liked && "fill-current")} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <Link href={`/song/${song.id}`}>
          <h3 className="font-semibold text-foreground truncate hover:text-primary transition-colors">
            {song.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
        
        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
          <span className="px-2 py-1 rounded-full bg-muted">{song.genre}</span>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {song.duration}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
