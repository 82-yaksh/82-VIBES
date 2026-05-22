'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  Music, 
  Mic, 
  User, 
  Sliders,
  Loader2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Play,
  Download,
  RefreshCw
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SongForm } from '@/components/song-form'
import { GenerationProgress } from '@/components/generation-progress'
import { GeneratedSong } from '@/components/generated-song'
import { cn } from '@/lib/utils'

type Step = 'describe' | 'customize' | 'generate' | 'result'

const steps: { id: Step; label: string; icon: typeof Sparkles }[] = [
  { id: 'describe', label: 'Describe', icon: Music },
  { id: 'customize', label: 'Customize', icon: Sliders },
  { id: 'generate', label: 'Generate', icon: Sparkles },
  { id: 'result', label: 'Your Song', icon: CheckCircle2 },
]

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState<Step>('describe')
  const [formData, setFormData] = useState({
    description: '',
    mood: '',
    genre: '',
    singerName: '',
    singerGender: 'female' as 'male' | 'female' | 'neutral',
    vocalStyle: 'smooth',
    tempo: 'medium' as 'slow' | 'medium' | 'fast',
    duration: '3:00',
    language: 'english',
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedSong, setGeneratedSong] = useState<{
    title: string
    lyrics: string
    duration: string
    genre: string
    artist: string
  } | null>(null)

  const currentStepIndex = steps.findIndex(s => s.id === currentStep)

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1
    if (nextIndex < steps.length) {
      if (steps[nextIndex].id === 'generate') {
        startGeneration()
      } else {
        setCurrentStep(steps[nextIndex].id)
      }
    }
  }

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id)
    }
  }

  const startGeneration = () => {
    setCurrentStep('generate')
    setIsGenerating(true)
    
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false)
      setGeneratedSong({
        title: generateTitle(formData.description, formData.mood),
        lyrics: generateLyrics(formData.description, formData.mood, formData.language),
        duration: formData.duration,
        genre: formData.genre,
        artist: formData.singerName || 'AI Artist',
      })
      setCurrentStep('result')
    }, 6000)
  }

  const handleRegenerate = () => {
    setGeneratedSong(null)
    startGeneration()
  }

  const handleStartOver = () => {
    setCurrentStep('describe')
    setGeneratedSong(null)
    setFormData({
      description: '',
      mood: '',
      genre: '',
      singerName: '',
      singerGender: 'female',
      vocalStyle: 'smooth',
      tempo: 'medium',
      duration: '3:00',
      language: 'english',
    })
  }

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-foreground">Create Your</span>{' '}
            <span className="text-primary neon-text-pink">Song</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Describe your vision and customize every detail of your AI-generated masterpiece
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = step.id === currentStep
              const isCompleted = index < currentStepIndex

              return (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={cn(
                        "w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 transition-all",
                        isActive && "border-primary bg-primary/20",
                        isCompleted && "border-primary bg-primary text-primary-foreground",
                        !isActive && !isCompleted && "border-border bg-card"
                      )}
                      animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" />
                      ) : (
                        <Icon className={cn(
                          "h-5 w-5 sm:h-6 sm:w-6",
                          isActive ? "text-primary" : "text-muted-foreground"
                        )} />
                      )}
                    </motion.div>
                    <span className={cn(
                      "text-xs mt-2 font-medium hidden sm:block",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}>
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={cn(
                      "w-8 sm:w-16 h-0.5 mx-2",
                      index < currentStepIndex ? "bg-primary" : "bg-border"
                    )} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {currentStep === 'describe' && (
            <motion.div
              key="describe"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <SongForm
                step="describe"
                formData={formData}
                setFormData={setFormData}
              />
            </motion.div>
          )}

          {currentStep === 'customize' && (
            <motion.div
              key="customize"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <SongForm
                step="customize"
                formData={formData}
                setFormData={setFormData}
              />
            </motion.div>
          )}

          {currentStep === 'generate' && (
            <motion.div
              key="generate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <GenerationProgress formData={formData} />
            </motion.div>
          )}

          {currentStep === 'result' && generatedSong && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <GeneratedSong
                song={generatedSong}
                onRegenerate={handleRegenerate}
                onStartOver={handleStartOver}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {(currentStep === 'describe' || currentStep === 'customize') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mt-8"
          >
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 'describe'}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === 'describe' && (!formData.description || !formData.genre || !formData.mood)) ||
                (currentStep === 'customize' && !formData.singerGender)
              }
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              {currentStep === 'customize' ? 'Generate Song' : 'Next'}
              {currentStep === 'customize' ? <Sparkles className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </Button>
          </motion.div>
        )}
      </div>
    </main>
  )
}

// Helper functions for demo
function generateTitle(description: string, mood: string): string {
  const titles = [
    'Neon Dreams',
    'Electric Heartbeat',
    'Midnight Echoes',
    'Digital Soul',
    'Cosmic Waves',
    'Crystal Memories',
    'Velvet Thunder',
    'Starlight Serenade',
  ]
  return titles[Math.floor(Math.random() * titles.length)]
}

function generateLyrics(description: string, mood: string, language: string): string {
  const lyrics: Record<string, string> = {
    english: `[Verse 1]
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

[Bridge]
Feel the pulse, feel the flow
Let the music take control
In this moment, we're alive
Watch our spirits rise and thrive

[Outro]
Neon dreams, electric souls
Together now, we're made whole`,

    hindi: `[Verse 1]
नीयन की रोशनी में आज रात
दिल की धड़कन उड़ान भरे
हर बीट एक सपना है
कुछ भी वैसा नहीं जैसा दिखता है

[Chorus]
हम नाच रहे हैं डिजिटल युग में
खाली पन्नों पर कहानी लिख रहे
दिल जुड़े हैं तारों से
ऊंचाई पर, और तेज जलते हुए

[Verse 2]
परछाइयां फर्श पर चलती हैं
बास दिल को छू जाता है
रोशनी और आवाज़ में खोये हुए
सब कुछ बिल्कुल सही लगता है

[Bridge]
धड़कन को महसूस करो, बहाव को महसूस करो
संगीत को नियंत्रण लेने दो
इस पल में, हम जीवित हैं
देखो हमारी आत्माएं उड़ती हैं

[Outro]
नीयन के सपने, इलेक्ट्रिक आत्माएं
साथ मिलकर, हम पूर्ण हैं`,

    punjabi: `[Verse 1]
ਨੀਓਨ ਦੀਆਂ ਲਾਈਟਾਂ ਵਿੱਚ ਅੱਜ ਰਾਤ
ਦਿਲ ਦੀ ਧੜਕਣ ਉੱਡਦੀ ਹੈ
ਹਰ ਬੀਟ ਇੱਕ ਸੁਪਨਾ ਹੈ
ਕੁਝ ਵੀ ਉਵੇਂ ਨਹੀਂ ਜਿਵੇਂ ਦਿਸਦਾ

[Chorus]
ਅਸੀਂ ਨੱਚ ਰਹੇ ਹਾਂ ਡਿਜੀਟਲ ਯੁੱਗ ਵਿੱਚ
ਖਾਲੀ ਪੰਨਿਆਂ ਤੇ ਕਹਾਣੀ ਲਿਖ ਰਹੇ
ਦਿਲ ਜੁੜੇ ਹਨ ਤਾਰਾਂ ਨਾਲ
ਉੱਚੇ ਚੜ੍ਹਦੇ, ਹੋਰ ਚਮਕਦੇ

[Verse 2]
ਪਰਛਾਵੇਂ ਫਰਸ਼ ਤੇ ਚੱਲਦੇ ਨੇ
ਬਾਸ ਦਿਲ ਨੂੰ ਛੂਹ ਜਾਂਦਾ
ਰੌਸ਼ਨੀ ਤੇ ਆਵਾਜ਼ ਵਿੱਚ ਗੁਆਚੇ
ਸਭ ਕੁਝ ਬਿਲਕੁਲ ਸਹੀ ਲੱਗਦਾ

[Bridge]
ਧੜਕਣ ਮਹਿਸੂਸ ਕਰੋ, ਵਹਾਅ ਮਹਿਸੂਸ ਕਰੋ
ਸੰਗੀਤ ਨੂੰ ਕਾਬੂ ਲੈਣ ਦਿਓ
ਇਸ ਪਲ ਵਿੱਚ, ਅਸੀਂ ਜ਼ਿੰਦਾ ਹਾਂ
ਦੇਖੋ ਸਾਡੀਆਂ ਰੂਹਾਂ ਉੱਡਦੀਆਂ

[Outro]
ਨੀਓਨ ਸੁਪਨੇ, ਇਲੈਕਟ੍ਰਿਕ ਰੂਹਾਂ
ਮਿਲ ਕੇ, ਅਸੀਂ ਮੁਕੰਮਲ ਹਾਂ`,

    spanish: `[Verse 1]
En el brillo de las luces neón esta noche
Siento el ritmo tomando vuelo
Cada golpe cae como un sueño
Nada es lo que parece

[Chorus]
Bailamos a través de la era digital
Escribiendo historias en esta página vacía
Corazones conectados por el cable
Subiendo más alto, brillando más fuerte

[Verse 2]
Las sombras se mueven por el suelo
Mientras el bajo golpea el corazón
Perdidos en olas de sonido y luz
Todo se siente tan bien

[Bridge]
Siente el pulso, siente el flujo
Deja que la música tome control
En este momento, estamos vivos
Mira nuestros espíritus elevarse

[Outro]
Sueños de neón, almas eléctricas
Juntos ahora, somos completos`,

    french: `[Verse 1]
Dans la lueur des néons ce soir
Je sens le rythme prendre son envol
Chaque battement tombe comme un rêve
Rien n'est jamais ce qu'il semble

[Chorus]
Nous dansons à travers l'ère numérique
Écrivant des histoires sur cette page vide
Cœurs connectés par le fil
Montant plus haut, brillant plus fort

[Verse 2]
Les ombres bougent sur le sol
Alors que la basse frappe au cœur
Perdus dans les vagues de son et lumière
Tout semble si juste

[Bridge]
Sens le pouls, sens le flux
Laisse la musique prendre le contrôle
En ce moment, nous sommes vivants
Regarde nos esprits s'élever

[Outro]
Rêves néon, âmes électriques
Ensemble maintenant, nous sommes entiers`,

    japanese: `[Verse 1]
ネオンの光の中で今夜
リズムが飛び立つのを感じる
すべてのビートは夢のように落ちる
何も見かけ通りではない

[Chorus]
デジタル時代を踊り抜ける
空白のページに物語を書く
ワイヤーでつながる心
高く昇り、明るく燃える

[Verse 2]
影がフロアを横切る
ベースが心を打つ
音と光の波に迷い込む
すべてがとても正しく感じる

[Bridge]
パルスを感じて、流れを感じて
音楽に身を任せて
この瞬間、私たちは生きている
私たちの魂が昇るのを見て

[Outro]
ネオンの夢、電気の魂
一緒になって、私たちは完全`,

    korean: `[Verse 1]
오늘 밤 네온 불빛 속에서
리듬이 날아오르는 걸 느껴
모든 비트가 꿈처럼 떨어져
아무것도 보이는 대로가 아니야

[Chorus]
우리는 디지털 시대를 춤추며
빈 페이지에 이야기를 써
와이어로 연결된 마음
더 높이 올라, 더 밝게 빛나

[Verse 2]
그림자가 바닥을 가로질러
베이스가 심장을 때려
소리와 빛의 파도에 빠져
모든 게 너무 좋아 느껴져

[Bridge]
맥박을 느껴, 흐름을 느껴
음악이 지배하게 해
이 순간, 우리는 살아있어
우리 영혼이 날아오르는 걸 봐

[Outro]
네온 꿈, 전기 영혼
함께하면 우린 완전해`,

    portuguese: `[Verse 1]
No brilho das luzes neon esta noite
Sinto o ritmo levantar voo
Cada batida cai como um sonho
Nada é o que parece

[Chorus]
Estamos dançando pela era digital
Escrevendo histórias nesta página vazia
Corações conectados pelo fio
Subindo mais alto, brilhando mais forte

[Verse 2]
Sombras se movem pelo chão
Enquanto o baixo bate no coração
Perdidos em ondas de som e luz
Tudo parece tão certo

[Bridge]
Sinta o pulso, sinta o fluxo
Deixe a música assumir o controle
Neste momento, estamos vivos
Veja nossos espíritos subirem

[Outro]
Sonhos de neon, almas elétricas
Juntos agora, somos completos`,
  }

  return lyrics[language] || lyrics.english
}
