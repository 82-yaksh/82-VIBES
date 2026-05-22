'use client'

import { useState, useEffect, use } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Play, 
  Pause, 
  Heart, 
  Download, 
  Share2, 
  ArrowLeft,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Shuffle,
  Clock,
  Calendar,
  Mic,
  Music2,
  User,
  Globe,
  ListMusic,
  MoreHorizontal
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Demo song data
const songData: Record<string, {
  id: string
  title: string
  artist: string
  genre: string
  duration: string
  mood: string
  createdAt: string
  plays: number
  liked: boolean
  language: string
  vocalStyle: string
  tempo: string
  lyrics: string
}> = {
  '1': {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Luna AI',
    genre: 'Electronic',
    duration: '3:24',
    mood: 'Energetic',
    createdAt: '2 hours ago',
    plays: 1234,
    liked: true,
    language: 'English',
    vocalStyle: 'Ethereal',
    tempo: 'Fast',
    lyrics: `[Verse 1]
In the glow of neon lights tonight
I feel the rhythm taking flight
Every beat drops like a dream
Nothing's ever what it seems

[Chorus]
We're dancing through the digital age
Writing stories on this empty page
Hearts connected through the wire
Rising higher, burning brighter

[Verse 2]
Shadows move across the floor
As the bass hits to the core
Lost in waves of sound and light
Everything just feels so right

[Chorus]
We're dancing through the digital age
Writing stories on this empty page
Hearts connected through the wire
Rising higher, burning brighter

[Bridge]
Feel the pulse, feel the flow
Let the music take control
In this moment, we're alive
Watch our spirits rise and thrive

[Outro]
Neon dreams, electric souls
Together now, we're made whole`,
  },
}

// Default song for demo
const defaultSong = {
  id: 'default',
  title: 'Midnight Echoes',
  artist: 'Stellar Voice',
  genre: 'Lo-Fi',
  duration: '4:02',
  mood: 'Chill',
  createdAt: '5 hours ago',
  plays: 892,
  liked: false,
  language: 'English',
  vocalStyle: 'Smooth',
  tempo: 'Medium',
  lyrics: `[Verse 1]
Soft whispers in the midnight air
Stars reflecting everywhere
A melody that fills the soul
Making broken pieces whole

[Chorus]
Echoes in the night so clear
Wash away the doubt and fear
In this moment, time stands still
Dancing on the windowsill

[Verse 2]
City lights like fireflies
Underneath the purple skies
Every note a gentle wave
Finding peace we always craved

[Chorus]
Echoes in the night so clear
Wash away the doubt and fear
In this moment, time stands still
Dancing on the windowsill

[Bridge]
Let the rhythm carry you
To a place where dreams come true
Where the music never ends
And the night becomes your friend

[Outro]
Midnight echoes, soft and bright
Guiding us into the light`,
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

export default function SongPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const song = songData[id] || defaultSong
  
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLiked, setIsLiked] = useState(song.liked)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [isRepeat, setIsRepeat] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [showLyrics, setShowLyrics] = useState(true)

  const totalDuration = parseInt(song.duration.split(':')[0]) * 60 + parseInt(song.duration.split(':')[1])
  const progress = (currentTime / totalDuration) * 100

  // Simulate playback
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setCurrentTime(t => {
        if (t >= totalDuration) {
          setIsPlaying(false)
          return 0
        }
        return t + 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [isPlaying, totalDuration])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const gradientColor = genreColors[song.genre] || 'from-primary to-accent'

  return (
    <main className="min-h-screen pt-20 pb-32">
      {/* Background Gradient */}
      <div className={`fixed inset-0 bg-gradient-to-b ${gradientColor} opacity-5 pointer-events-none`} />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Link href="/library">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Library
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Album Art & Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Album Art */}
            <div className={`relative aspect-square rounded-2xl bg-gradient-to-br ${gradientColor} overflow-hidden`}>
              <div className="absolute inset-0 grid-bg opacity-20" />
              
              {/* Animated Visualizer */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex items-end gap-1 h-32">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 rounded-full bg-white/80"
                      animate={isPlaying ? {
                        height: [20, Math.random() * 80 + 40, 20],
                      } : { height: 20 }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay: i * 0.03,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Like Button */}
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={cn(
                  "absolute top-4 right-4 p-3 rounded-full backdrop-blur-sm transition-all",
                  isLiked 
                    ? "bg-pink-500/20 text-pink-500" 
                    : "bg-black/20 text-white hover:bg-black/30"
                )}
              >
                <Heart className={cn("h-6 w-6", isLiked && "fill-current")} />
              </button>
            </div>

            {/* Song Info */}
            <div className="text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">{song.title}</h1>
              <p className="text-xl text-muted-foreground">{song.artist}</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div 
                className="h-2 bg-muted rounded-full overflow-hidden cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const percent = (e.clientX - rect.left) / rect.width
                  setCurrentTime(percent * totalDuration)
                }}
              >
                <motion.div
                  className={`h-full bg-gradient-to-r ${gradientColor} rounded-full`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-muted-foreground font-mono">
                <span>{formatTime(currentTime)}</span>
                <span>{song.duration}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setIsShuffle(!isShuffle)}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  isShuffle ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Shuffle className="h-5 w-5" />
              </button>
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <SkipBack className="h-6 w-6" />
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${gradientColor} flex items-center justify-center text-white shadow-lg`}
              >
                {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 ml-1" />}
              </motion.button>
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <SkipForward className="h-6 w-6" />
              </button>
              <button
                onClick={() => setIsRepeat(!isRepeat)}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  isRepeat ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Repeat className="h-5 w-5" />
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value))
                  setIsMuted(false)
                }}
                className="w-32 accent-primary"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" className="gap-2">
                <ListMusic className="h-4 w-4" />
                Add to Playlist
              </Button>
            </div>
          </motion.div>

          {/* Right Column - Details & Lyrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Song Details */}
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <h2 className="text-lg font-semibold mb-4 text-foreground">Song Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Music2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Genre</p>
                    <p className="font-medium text-foreground">{song.genre}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Mood</p>
                    <p className="font-medium text-foreground">{song.mood}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Duration</p>
                    <p className="font-medium text-foreground">{song.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Artist</p>
                    <p className="font-medium text-foreground">{song.artist}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mic className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Vocal Style</p>
                    <p className="font-medium text-foreground">{song.vocalStyle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Language</p>
                    <p className="font-medium text-foreground">{song.language}</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-6 pt-6 border-t border-border flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  <span>{song.plays.toLocaleString()} plays</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Created {song.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Lyrics */}
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
              <button
                onClick={() => setShowLyrics(!showLyrics)}
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
              >
                <h2 className="text-lg font-semibold text-foreground">Lyrics</h2>
                <motion.span
                  animate={{ rotate: showLyrics ? 180 : 0 }}
                  className="text-muted-foreground"
                >
                  ▼
                </motion.span>
              </button>
              {showLyrics && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-4 pb-6"
                >
                  <pre className="whitespace-pre-wrap font-sans text-sm text-muted-foreground leading-relaxed">
                    {song.lyrics}
                  </pre>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
