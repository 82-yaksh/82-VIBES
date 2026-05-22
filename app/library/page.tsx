'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Grid3X3, 
  List, 
  Play, 
  Pause,
  Heart,
  Clock,
  Music2,
  Filter,
  SortAsc,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SongCard } from '@/components/song-card'
import { cn } from '@/lib/utils'

// Demo songs data
const demoSongs = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Luna AI',
    genre: 'Electronic',
    duration: '3:24',
    mood: 'Energetic',
    createdAt: '2 hours ago',
    plays: 1234,
    liked: true,
  },
  {
    id: '2',
    title: 'Midnight Echoes',
    artist: 'Stellar Voice',
    genre: 'Lo-Fi',
    duration: '4:02',
    mood: 'Chill',
    createdAt: '5 hours ago',
    plays: 892,
    liked: false,
  },
  {
    id: '3',
    title: 'Digital Soul',
    artist: 'Nova',
    genre: 'Pop',
    duration: '3:15',
    mood: 'Happy',
    createdAt: '1 day ago',
    plays: 2341,
    liked: true,
  },
  {
    id: '4',
    title: 'Velvet Thunder',
    artist: 'Echo AI',
    genre: 'Rock',
    duration: '4:38',
    mood: 'Intense',
    createdAt: '2 days ago',
    plays: 567,
    liked: false,
  },
  {
    id: '5',
    title: 'Crystal Memories',
    artist: 'Harmony',
    genre: 'R&B',
    duration: '3:52',
    mood: 'Romantic',
    createdAt: '3 days ago',
    plays: 1890,
    liked: true,
  },
  {
    id: '6',
    title: 'Starlight Serenade',
    artist: 'Cosmic AI',
    genre: 'Jazz',
    duration: '5:11',
    mood: 'Chill',
    createdAt: '4 days ago',
    plays: 456,
    liked: false,
  },
  {
    id: '7',
    title: 'Electric Heartbeat',
    artist: 'Pulse',
    genre: 'Hip-Hop',
    duration: '3:08',
    mood: 'Energetic',
    createdAt: '5 days ago',
    plays: 3421,
    liked: true,
  },
  {
    id: '8',
    title: 'Cosmic Waves',
    artist: 'Aurora AI',
    genre: 'Electronic',
    duration: '4:25',
    mood: 'Happy',
    createdAt: '1 week ago',
    plays: 789,
    liked: false,
  },
]

const genres = ['All', 'Pop', 'Hip-Hop', 'Rock', 'Electronic', 'R&B', 'Lo-Fi', 'Jazz']
const moods = ['All', 'Happy', 'Sad', 'Energetic', 'Romantic', 'Chill', 'Intense']

export default function LibraryPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedMood, setSelectedMood] = useState('All')
  const [songs, setSongs] = useState(demoSongs)
  const [playingSongId, setPlayingSongId] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const filteredSongs = songs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         song.artist.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGenre = selectedGenre === 'All' || song.genre === selectedGenre
    const matchesMood = selectedMood === 'All' || song.mood === selectedMood
    return matchesSearch && matchesGenre && matchesMood
  })

  const handleToggleLike = (id: string) => {
    setSongs(songs.map(song => 
      song.id === id ? { ...song, liked: !song.liked } : song
    ))
  }

  const handleTogglePlay = (id: string) => {
    setPlayingSongId(playingSongId === id ? null : id)
  }

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              <span className="text-foreground">Your</span>{' '}
              <span className="text-primary neon-text-pink">Library</span>
            </h1>
            <p className="text-muted-foreground">
              {filteredSongs.length} songs in your collection
            </p>
          </div>
          <Link href="/create">
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <Sparkles className="h-4 w-4" />
              Create New Song
            </Button>
          </Link>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4 mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search songs, artists..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* View Toggle & Filter */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(showFilters && "border-primary text-primary")}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    "p-2.5 transition-colors",
                    viewMode === 'grid' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-label="Grid view"
                >
                  <Grid3X3 className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    "p-2.5 transition-colors",
                    viewMode === 'list' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-label="List view"
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-4 space-y-4">
                  {/* Genre Filter */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Genre</label>
                    <div className="flex flex-wrap gap-2">
                      {genres.map((genre) => (
                        <button
                          key={genre}
                          onClick={() => setSelectedGenre(genre)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            selectedGenre === genre
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {genre}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mood Filter */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Mood</label>
                    <div className="flex flex-wrap gap-2">
                      {moods.map((mood) => (
                        <button
                          key={mood}
                          onClick={() => setSelectedMood(mood)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            selectedMood === mood
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {mood}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Songs Grid/List */}
        {filteredSongs.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={cn(
              viewMode === 'grid' 
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                : "space-y-3"
            )}
          >
            {filteredSongs.map((song, index) => (
              <SongCard
                key={song.id}
                song={song}
                viewMode={viewMode}
                isPlaying={playingSongId === song.id}
                onTogglePlay={() => handleTogglePlay(song.id)}
                onToggleLike={() => handleToggleLike(song.id)}
                delay={index * 0.05}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Music2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No songs found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or create a new song
            </p>
            <Link href="/create">
              <Button className="gap-2">
                <Sparkles className="h-4 w-4" />
                Create Your First Song
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </main>
  )
}
