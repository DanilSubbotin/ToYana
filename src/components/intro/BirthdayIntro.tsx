
import { motion } from 'motion/react'
import { Sparkles } from '../ui/Sparkles'
import { Button } from '../ui/Button'

interface BirthdayIntroProps {
    onContinue: () => void
}

const words = ['happy', 'birthday', 'to', 'Yana']

const wordVariants = {
    hidden: {
        opacity: 0,
        y: 28,
        scale: 0.85,
        filter: 'blur(10px)',
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
            duration: 0.8,
            ease: 'easeOut' as const,
        },
    },
}

export function BirthdayIntro({ onContinue }: BirthdayIntroProps) {
    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="
        relative flex min-h-svh flex-col
        items-center justify-center overflow-hidden
        bg-[radial-gradient(ellipse_at_top,#FFF5F7_0%,#FFF9F1_75%)]
        px-5 py-16 text-center
      "
        >
            <Sparkles />

            <div className="pointer-events-none absolute -left-22.5 top-[15%] h-56 w-56 rounded-full bg-pink-soft/40 blur-3xl" />
            <div className="pointer-events-none absolute bottom-[8%] -right-20 h-64 w-64 rounded-full bg-rose/10 blur-3xl" />

            <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-8 font-body text-xs uppercase tracking-[0.35em] text-rose"
                >
                    A little celebration for you
                </motion.p>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                delayChildren: 0.4,
                                staggerChildren: 0.85,
                            },
                        },
                    }}
                    className="flex flex-col items-center"
                >
                    {words.map((word, index) => (
                        <motion.h1
                            key={word}
                            variants={wordVariants}
                            className={`
                leading-[1.05]
                ${index === 3
                                    ? 'font-script text-7xl text-rose sm:text-8xl md:text-9xl'
                                    : 'font-display text-5xl font-medium text-text sm:text-6xl md:text-7xl'
                                }
              `}
                        >
                            {word}
                        </motion.h1>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 4.3 }}
                    className="mt-10 flex flex-col items-center gap-6"
                >
                    <p className="max-w-xs font-jost text-sm leading-7 text-text/70 sm:text-base">
                        Сегодня, этот маленький подарок только для тебя.
                    </p>

                    <Button onClick={onContinue}>
                        <span className='font-jost'>Открой праздничное письмо</span>
                        <span className="ml-2" aria-hidden="true">♡</span>
                    </Button>
                </motion.div>
            </div>
        </motion.main>
    )
}
