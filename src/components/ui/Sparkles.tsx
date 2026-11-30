
import { motion } from 'motion/react'

const sparkles = [
    { left: '10%', top: '20%', delay: 0 },
    { left: '85%', top: '15%', delay: 0.8 },
    { left: '20%', top: '75%', delay: 1.4 },
    { left: '90%', top: '70%', delay: 0.5 },
    { left: '50%', top: '10%', delay: 1.8 },
    { left: '70%', top: '85%', delay: 1.1 },
    { left: '5%', top: '50%', delay: 2.1 },
]

export function Sparkles() {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {sparkles.map((sparkle, index) => (
                <motion.div
                    key={index}
                    className="absolute text-pink-muted"
                    style={{
                        left: sparkle.left,
                        top: sparkle.top,
                    }}
                    animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [0.7, 1.2, 0.7],
                        rotate: [0, 90, 180],
                    }}
                    transition={{
                        duration: 3,
                        delay: sparkle.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    ✦
                </motion.div>
            ))}
        </div>
    )
}
