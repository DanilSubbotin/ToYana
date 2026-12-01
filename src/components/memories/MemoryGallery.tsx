
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
    ArrowLeft,
    ArrowRight,
    Heart,
    Play,
    Sparkles,
    X,
} from 'lucide-react'
import { Button } from '../ui/Button'
import { memories, type Memory } from '../../data/memories'

type Filter = 'all' | 'photo' | 'video'

interface MemoryGalleryProps {
    onContinue: () => void
}

export function MemoryGallery({ onContinue }: MemoryGalleryProps) {
    const [filter, setFilter] = useState<Filter>('all')
    const [activeMemory, setActiveMemory] = useState<Memory | null>(null)

    const filteredMemories = memories.filter((memory) => {
        return filter === 'all' || memory.type === filter
    })

    const activeIndex = activeMemory
        ? filteredMemories.findIndex((memory) => memory.id === activeMemory.id)
        : -1

    const changeMemory = (direction: number) => {
        if (activeIndex === -1 || filteredMemories.length === 0) return

        const nextIndex =
            (activeIndex + direction + filteredMemories.length) %
            filteredMemories.length

        setActiveMemory(filteredMemories[nextIndex])
    }

    const filters: { id: Filter; label: string }[] = [
        { id: 'all', label: 'All memories' },
        { id: 'photo', label: 'Photos' },
        { id: 'video', label: 'Videos' },
    ]

    return (
        <main className="relative min-h-screen overflow-hidden bg-blush px-4 py-16 sm:px-8">
            {/* Decorations */}
            <motion.div
                className="pointer-events-none absolute right-[8%] top-20 text-pink-muted"
                animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
            >
                <Heart size={28} fill="currentColor" />
            </motion.div>

            <div className="relative mx-auto max-w-6xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-10 text-center"
                >
                    <p className="mb-3 font-body text-[10px] uppercase tracking-[0.3em] text-rose">
                        Every little moment matters
                    </p>

                    <h1 className="font-display text-5xl italic text-text sm:text-6xl">
                        Наши маленькие воспоминания
                        <span className="ml-2 text-rose">♡</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-md font-jost text-sm text-text/60">
                        Коллекция моментов, улыбок, забавных видео и воспоминаний,
                        которые для меня — целый мир.
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="mb-10 flex flex-wrap justify-center gap-2">
                    {filters.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                                setFilter(item.id)
                                setActiveMemory(null)
                            }}
                            className={`rounded-full border px-5 py-2.5 font-body text-xs transition-all duration-300 ${filter === item.id
                                ? 'border-rose bg-rose text-white shadow-md shadow-rose/20'
                                : 'border-pink-muted/60 bg-cream text-text/70 hover:border-rose hover:text-rose'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Gallery */}
                {filteredMemories.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredMemories.map((memory, index) => (
                                <motion.button
                                    layout
                                    key={memory.id}
                                    type="button"
                                    onClick={() => setActiveMemory(memory)}
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4, delay: index * 0.04 }}
                                    className={`group rounded-sm bg-cream p-2 pb-4 text-left shadow-[0_8px_25px_rgba(167,93,123,0.12)] transition-shadow hover:shadow-[0_14px_35px_rgba(167,93,123,0.2)] ${index % 2 === 0 ? '-rotate-1' : 'rotate-1'
                                        }`}
                                >
                                    <div className="relative aspect-4/5 overflow-hidden bg-linear-to-br from-pink-soft via-cream to-[#EAB8C9]">
                                        {memory.type === 'photo' && memory.src ? (
                                            <img
                                                src={`${import.meta.env.BASE_URL}${memory.src}`}
                                                alt={memory.caption}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : memory.type === 'video' && memory.cover ? (
                                            <img
                                                src={`${import.meta.env.BASE_URL}${memory.cover}`}
                                                alt={memory.caption}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full flex-col items-center justify-center gap-3 p-3 text-center">
                                                {memory.type === 'video' ? (
                                                    <Play size={30} className="text-rose" />
                                                ) : (
                                                    <Heart size={30} className="text-rose" />
                                                )}
                                                <span className="font-display text-lg italic text-rose-dark">
                                                    {memory.type === 'video' ? 'A little movie' : 'A little moment'}
                                                </span>
                                                <span className="font-body text-[9px] uppercase tracking-widest text-rose/60">
                                                    Add your memory
                                                </span>
                                            </div>
                                        )}

                                        {memory.type === 'video' && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-rose shadow-lg transition-transform group-hover:scale-110">
                                                    <Play size={20} fill="currentColor" />
                                                </span>
                                            </div>
                                        )}

                                        <span className="absolute left-2 top-2 rounded-full bg-cream/90 px-2.5 py-1 font-body text-[9px] uppercase tracking-wider text-rose-dark">
                                            {memory.type === 'photo' ? 'Photo' : 'Video'}
                                        </span>
                                    </div>

                                    <div className="px-2 pt-3">
                                        <p className="font-display text-lg italic text-text">
                                            {memory.caption}
                                        </p>
                                        <p className="mt-1 font-body text-[10px] text-rose/70">
                                            {memory.date}
                                        </p>
                                    </div>
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <p className="py-16 text-center font-display text-xl italic text-rose">
                        No memories here yet ♡
                    </p>
                )}

                {/* Bottom message */}
                <div className="mt-16 text-center">
                    <Sparkles className="mx-auto mb-4 text-rose" size={22} />
                    <p className="font-display text-2xl italic text-rose-dark">
                        И это ведь только начало...
                    </p>

                    <div className="mt-8">
                        <Button onClick={onContinue}>
                            <span className='font-jost'>Открой наш маленький мир ♡</span>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Fullscreen viewer */}
            <AnimatePresence>
                {activeMemory && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#251923]/95 p-4 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveMemory(null)}
                    >
                        <button
                            type="button"
                            aria-label="Close viewer"
                            onClick={() => setActiveMemory(null)}
                            className="absolute right-5 top-5 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                        >
                            <X size={22} />
                        </button>

                        {filteredMemories.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Previous memory"
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        changeMemory(-1)
                                    }}
                                    className="absolute left-2 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
                                >
                                    <ArrowLeft size={22} />
                                </button>

                                <button
                                    type="button"
                                    aria-label="Next memory"
                                    onClick={(event) => {
                                        event.stopPropagation()
                                        changeMemory(1)
                                    }}
                                    className="absolute right-2 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
                                >
                                    <ArrowRight size={22} />
                                </button>
                            </>
                        )}

                        <motion.div
                            key={activeMemory.id}
                            initial={{ opacity: 0, scale: 0.95, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.25 }}
                            onClick={(event) => event.stopPropagation()}
                            className="w-full max-w-3xl"
                        >
                            {activeMemory.type === 'photo' && activeMemory.src ? (
                                <img
                                    src={`${import.meta.env.BASE_URL}${activeMemory.src}`}
                                    alt={activeMemory.caption}
                                    className="mx-auto max-h-[72vh] max-w-full rounded-sm object-contain shadow-2xl"
                                />
                            ) : activeMemory.type === 'video' && activeMemory.src ? (
                                <video
                                    key={activeMemory.src}
                                    src={`${import.meta.env.BASE_URL}${activeMemory.src}`}
                                    poster={`${import.meta.env.BASE_URL}${activeMemory.cover}` || undefined}
                                    controls
                                    autoPlay
                                    playsInline
                                    className="mx-auto max-h-[72vh] w-full rounded-sm bg-black shadow-2xl"
                                />
                            ) : (
                                <div className="mx-auto flex aspect-video max-w-xl flex-col items-center justify-center gap-3 rounded-xl border border-white/20 bg-cream p-8 text-center">
                                    {activeMemory.type === 'video' ? (
                                        <Play size={36} className="text-rose" />
                                    ) : (
                                        <Heart size={36} className="text-rose" />
                                    )}
                                    <p className="font-display text-2xl italic text-text">
                                        Your memory will be here ♡
                                    </p>
                                    <p className="font-body text-xs text-text/60">
                                        Add the file path in src/data/memories.ts
                                    </p>
                                </div>
                            )}

                            <div className="mt-5 text-center">
                                <p className="font-display text-2xl italic text-white">
                                    {activeMemory.caption}
                                </p>
                                <p className="mt-1 font-body text-xs text-white/60">
                                    {activeMemory.date}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    )
}
