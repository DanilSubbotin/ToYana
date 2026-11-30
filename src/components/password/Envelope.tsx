
import { motion } from 'motion/react'

interface EnvelopeProps {
    isOpen: boolean
}

export function Envelope({ isOpen }: EnvelopeProps) {
    return (
        <div className="relative mx-auto h-40 w-56">
            {/* Тело конверта */}
            <motion.div
                className="absolute bottom-0 z-10 h-32 w-full rounded-md bg-[#F5D5E0] shadow-xl"
                animate={{
                    scale: isOpen ? 0.98 : 1,
                }}
            />

            {/* Внутренняя открытка */}
            <motion.div
                className="absolute left-3 z-20 flex h-28 w-[calc(100%-24px)] items-center justify-center rounded-sm bg-cream shadow-md"
                initial={{ y: 0, opacity: 0 }}
                animate={{
                    y: isOpen ? -65 : 0,
                    opacity: isOpen ? 1 : 0,
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <span className="font-script text-3xl text-rose">
                    For Yana ♡
                </span>
            </motion.div>

            {/* Клапан */}
            <motion.div
                className="absolute top-8 z-30 h-0 w-0 border-x-112 border-t-75 border-x-transparent border-t-pink-muted"
                style={{
                    transformOrigin: 'top center',
                }}
                animate={{
                    rotateX: isOpen ? 180 : 0,
                    zIndex: isOpen ? 0 : 30,
                }}
                transition={{ duration: 0.7 }}
            />

            {/* Сердечко */}
            <motion.div
                className="absolute left-1/2 top-16 z-40 -translate-x-1/2 text-3xl text-rose-dark"
                animate={{
                    opacity: isOpen ? 0 : 1,
                    scale: isOpen ? 0 : [1, 1.15, 1],
                }}
                transition={{
                    duration: 0.5,
                    repeat: isOpen ? 0 : Infinity,
                    repeatType: 'reverse',
                }}
            >
                ♥
            </motion.div>
        </div>
    )
}
