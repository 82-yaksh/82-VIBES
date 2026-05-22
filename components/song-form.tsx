'use client'

import { motion } from 'framer-motion'
import { 
  Music2, 
  Heart, 
  Zap, 
  Sun, 
  Moon, 
  Cloud,
  Flame,
  Sparkles,
  User,
  Globe
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormData {
  description: string
  mood: string
  genre: string
  singerName: string
  singerGender: 'male' | 'female' | 'neutral'
  vocalStyle: string
  tempo: 'slow' | 'medium' | 'fast'
  duration: string
  language: string
}

interface SongFormProps {
  step: 'describe' | 'customize'
  formData: FormData
  setFormData: (data: FormData) => void
}

const genres = [
  { id: 'pop', label: 'Pop', color: 'from-pink-500 to-rose-500' },
  { id: 'hiphop', label: 'Hip-Hop', color: 'from-orange-500 to-amber-500' },
  { id: 'rock', label: 'Rock', color: 'from-red-500 to-rose-600' },
  { id: 'electronic', label: 'Electronic', color: 'from-cyan-500 to-blue-500' },
  { id: 'rnb', label: 'R&B', color: 'from-purple-500 to-violet-500' },
  { id: 'lofi', label: 'Lo-Fi', color: 'from-teal-500 to-emerald-500' },
  { id: 'country', label: 'Country', color: 'from-amber-500 to-yellow-500' },
  { id: 'jazz', label: 'Jazz', color: 'from-indigo-500 to-blue-500' },
]

const moods = [
  { id: 'happy', label: 'Happy', icon: Sun },
  { id: 'sad', label: 'Sad', icon: Cloud },
  { id: 'energetic', label: 'Energetic', icon: Zap },
  { id: 'romantic', label: 'Romantic', icon: Heart },
  { id: 'chill', label: 'Chill', icon: Moon },
  { id: 'intense', label: 'Intense', icon: Flame },
]

const vocalStyles = [
  { id: 'smooth', label: 'Smooth & Silky' },
  { id: 'powerful', label: 'Powerful & Bold' },
  { id: 'soft', label: 'Soft & Gentle' },
  { id: 'raspy', label: 'Raspy & Raw' },
  { id: 'ethereal', label: 'Ethereal & Dreamy' },
  { id: 'energetic', label: 'Energetic & Upbeat' },
]

const languages = [
  { id: 'english', label: 'English' },
  { id: 'hindi', label: 'Hindi' },
  { id: 'spanish', label: 'Spanish' },
  { id: 'french', label: 'French' },
  { id: 'japanese', label: 'Japanese' },
  { id: 'korean', label: 'Korean' },
  { id: 'portuguese', label: 'Portuguese' },
  { id: 'punjabi', label: 'Punjabi' },
]

const durations = ['2:00', '2:30', '3:00', '3:30', '4:00', '4:30']

export function SongForm({ step, formData, setFormData }: SongFormProps) {
  if (step === 'describe') {
    return (
      <div className="space-y-8">
        {/* Description */}
        <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
          <label className="block text-lg font-semibold mb-4 text-foreground">
            Describe Your Song
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Tell us about your song idea... A summer anthem about freedom? A heartfelt ballad about lost love? An energetic workout track?"
            className="w-full h-32 px-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none text-foreground placeholder:text-muted-foreground"
          />
          <p className="text-xs text-muted-foreground mt-2">
            Be as descriptive as you want - include themes, emotions, or specific imagery
          </p>
        </div>

        {/* Genre Selection */}
        <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
          <label className="block text-lg font-semibold mb-4 text-foreground">
            Choose a Genre
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {genres.map((genre) => (
              <motion.button
                key={genre.id}
                onClick={() => setFormData({ ...formData, genre: genre.id })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "relative px-4 py-3 rounded-lg border-2 font-medium transition-all overflow-hidden",
                  formData.genre === genre.id
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                {formData.genre === genre.id && (
                  <motion.div
                    layoutId="genre-indicator"
                    className={`absolute inset-0 bg-gradient-to-r ${genre.color} opacity-20`}
                  />
                )}
                <span className="relative">{genre.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Mood Selection */}
        <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
          <label className="block text-lg font-semibold mb-4 text-foreground">
            Set the Mood
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {moods.map((mood) => {
              const Icon = mood.icon
              return (
                <motion.button
                  key={mood.id}
                  onClick={() => setFormData({ ...formData, mood: mood.id })}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 font-medium transition-all",
                    formData.mood === mood.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{mood.label}</span>
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Customize step
  return (
    <div className="space-y-8">
      {/* Artist Name */}
      <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
        <label className="block text-lg font-semibold mb-4 text-foreground">
          Artist Name
        </label>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <User className="h-6 w-6 text-primary" />
          </div>
          <input
            type="text"
            value={formData.singerName}
            onChange={(e) => setFormData({ ...formData, singerName: e.target.value })}
            placeholder="Enter artist name (optional)"
            className="flex-1 px-4 py-3 rounded-lg bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Singer Gender */}
      <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
        <label className="block text-lg font-semibold mb-4 text-foreground">
          Voice Type
        </label>
        <div className="grid grid-cols-3 gap-3">
          {(['female', 'male', 'neutral'] as const).map((gender) => (
            <motion.button
              key={gender}
              onClick={() => setFormData({ ...formData, singerGender: gender })}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "px-4 py-4 rounded-lg border-2 font-medium transition-all capitalize",
                formData.singerGender === gender
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50"
              )}
            >
              {gender === 'neutral' ? 'Non-Binary' : gender}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Vocal Style */}
      <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
        <label className="block text-lg font-semibold mb-4 text-foreground">
          Vocal Style
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {vocalStyles.map((style) => (
            <motion.button
              key={style.id}
              onClick={() => setFormData({ ...formData, vocalStyle: style.id })}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all",
                formData.vocalStyle === style.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50"
              )}
            >
              {style.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tempo & Duration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
          <label className="block text-lg font-semibold mb-4 text-foreground">
            Tempo
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['slow', 'medium', 'fast'] as const).map((tempo) => (
              <motion.button
                key={tempo}
                onClick={() => setFormData({ ...formData, tempo })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "px-3 py-2 rounded-lg border-2 text-sm font-medium transition-all capitalize",
                  formData.tempo === tempo
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50"
                )}
              >
                {tempo}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
          <label className="block text-lg font-semibold mb-4 text-foreground">
            Duration
          </label>
          <select
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none text-foreground"
          >
            {durations.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Language */}
      <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
        <label className="block text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" />
          Language
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {languages.map((lang) => (
            <motion.button
              key={lang.id}
              onClick={() => setFormData({ ...formData, language: lang.id })}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all",
                formData.language === lang.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50"
              )}
            >
              {lang.label}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
