
import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
    Pause,
    Play,
    Music2,
    Volume2,
    SkipBack,
    SkipForward,
    Disc3,
} from 'lucide-react'
import { songs } from '../../data/songs'

interface OurSongProps {
    onNext: () => void
}

export default function OurSong({ onNext }: OurSongProps) {
    const audioRef = useRef<HTMLAudioElement>(null)

    const [currentIndex, setCurrentIndex] = useState(2)
    const [isPlaying, setIsPlaying] = useState(false)
    const [shouldPlay, setShouldPlay] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)

    const currentSong = songs[currentIndex]

    useEffect(() => {
        if (!shouldPlay) return

        const audio = audioRef.current
        if (!audio) return

        audio.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false))

        setShouldPlay(false)
    }, [currentIndex, shouldPlay])

    const togglePlayback = async () => {
        const audio = audioRef.current
        if (!audio) return

        if (isPlaying) {
            audio.pause()
            setIsPlaying(false)
        } else {
            try {
                await audio.play()
                setIsPlaying(true)
            } catch {
                setIsPlaying(false)
            }
        }
    }

    const selectSong = (index: number) => {
        if (index === currentIndex) {
            const audio = audioRef.current
            if (!audio) return

            audio.currentTime = 0
            audio.play()
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false))
            return
        }

        setCurrentIndex(index)
        setCurrentTime(0)
        setDuration(0)
        setShouldPlay(true)
    }

    const nextSong = () => {
        selectSong((currentIndex + 1) % songs.length)
    }

    const previousSong = () => {
        if (currentTime > 3) {
            const audio = audioRef.current
            if (audio) audio.currentTime = 0
            setCurrentTime(0)
            return
        }

        selectSong((currentIndex - 1 + songs.length) % songs.length)
    }

    const handleEnded = () => {
        setIsPlaying(false)
        setCurrentIndex((index) => (index + 1) % songs.length)
        setCurrentTime(0)
        setShouldPlay(true)
    }

    const formatTime = (time: number) => {
        if (!Number.isFinite(time)) return '0:00'

        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)

        return `${minutes}:${String(seconds).padStart(2, '0')}`
    }

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#171519] px-5 py-16 text-[#FFF5F7]">
            <audio
                ref={audioRef}
                src={`${import.meta.env.BASE_URL}${currentSong.src}`}
                preload="metadata"
                onTimeUpdate={(event) =>
                    setCurrentTime(event.currentTarget.currentTime)
                }
                onLoadedMetadata={(event) =>
                    setDuration(event.currentTarget.duration || 0)
                }
                onEnded={handleEnded}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />

            <div className="pointer-events-none absolute inset-0 opacity-20">
                <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#A75D7B] blur-[120px]" />
                <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#49333F] blur-[120px]" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-md text-center">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <div className="mb-8 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C77B98]">
                        <Music2 size={15} />
                        Our songs
                    </div>

                    <div className="relative mx-auto mb-9 flex aspect-square w-full max-w-[280px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#49333F] via-[#29232A] to-[#171519] shadow-2xl">
                        <motion.div
                            animate={{ rotate: isPlaying ? 360 : 0 }}
                            transition={{
                                duration: 20,
                                repeat: isPlaying ? Infinity : 0,
                                ease: 'linear',
                            }}
                            className="flex h-44 w-44 items-center justify-center rounded-full border border-white/20 bg-[#171519] shadow-xl"
                        >
                            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#C77B98]/40 bg-gradient-to-br from-[#49333F] to-[#171519]">
                                <Disc3 size={58} className="text-[#EAB8C9]" />
                            </div>
                        </motion.div>

                        <div className="absolute bottom-5 left-0 right-0 text-center text-[10px] tracking-[0.35em] text-white/50">
                            A LITTLE WORLD OF US
                        </div>
                    </div>

                    <h1 className="font-display text-4xl italic">
                        {currentSong.title}
                    </h1>

                    <p className="mt-2 text-sm tracking-widest text-white/50">
                        {currentSong.artist}
                    </p>

                    <p className="font-jost mx-auto mt-6 max-w-xs text-sm text-[#D6C5CE]">
                        Некоторые песни ощущаются как-то иначе. Они всегда будут напоминать мне о нас. ♡
                    </p>

                    <div className="mt-8">
                        <input
                            type="range"
                            min={0}
                            max={duration || 100}
                            value={Math.min(currentTime, duration || 100)}
                            onChange={(event) => {
                                const audio = audioRef.current
                                if (!audio) return

                                const time = Number(event.target.value)
                                audio.currentTime = time
                                setCurrentTime(time)
                            }}
                            className="h-1.5 w-full cursor-pointer accent-[#C77B98]"
                            aria-label="Song progress"
                        />

                        <div className="flex justify-between text-xs text-white/40">
                            <span>{formatTime(currentTime)}</span>
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-8">
                        <button
                            onClick={previousSong}
                            aria-label="Previous song"
                            className="text-[#EAB8C9] transition hover:scale-110"
                        >
                            <SkipBack size={25} />
                        </button>

                        <button
                            onClick={togglePlayback}
                            aria-label={isPlaying ? 'Pause song' : 'Play song'}
                            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C77B98] text-[#171519] shadow-lg transition hover:scale-105 active:scale-95"
                        >
                            {isPlaying ? (
                                <Pause size={27} />
                            ) : (
                                <Play size={27} className="ml-1" />
                            )}
                        </button>

                        <button
                            onClick={nextSong}
                            aria-label="Next song"
                            className="text-[#EAB8C9] transition hover:scale-110"
                        >
                            <SkipForward size={25} />
                        </button>
                    </div>

                    <div className="mt-5 flex items-center justify-center gap-2 text-xs text-white/40">
                        <Volume2 size={14} />
                        A little melody for you
                    </div>

                    <div className="mt-12 text-left">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xs uppercase tracking-[0.3em] text-[#C77B98]">
                                Our playlist
                            </h2>
                            <span className="text-xs text-white/40">
                                {songs.length} songs
                            </span>
                        </div>

                        <div className="space-y-2">
                            {songs.map((song, index) => {
                                const isActive = index === currentIndex

                                return (
                                    <button
                                        key={song.id}
                                        onClick={() => selectSong(index)}
                                        className={`flex w-full items-center gap-4 rounded-xl border p-3 text-left transition ${isActive
                                            ? 'border-[#C77B98]/50 bg-[#C77B98]/10'
                                            : 'border-white/5 bg-white/[0.03] hover:bg-white/[0.07]'
                                            }`}
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#49333F] text-[#EAB8C9]">
                                            {isActive && isPlaying ? (
                                                <Music2 size={19} />
                                            ) : (
                                                <Play size={17} />
                                            )}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className={`truncate text-sm ${isActive ? 'text-[#EAB8C9]' : 'text-white/90'
                                                }`}>
                                                {song.title}
                                            </p>
                                            <p className="mt-1 text-xs text-white/40">
                                                {song.artist}
                                            </p>
                                        </div>

                                        <span className="text-xs text-white/30">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <button
                        onClick={onNext}
                        className="mt-12 rounded-full border border-rose/50 px-7 py-3 text-sm text-pink-muted transition hover:bg-rose/10"
                    >
                        <span className='font-jost'>И...последнее на сегодня →</span>
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
