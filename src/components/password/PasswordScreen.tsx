import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { Envelope } from './Envelope'
import { PasswordInput } from './PasswordInput'
import { Sparkles } from '../ui/Sparkles'

interface PasswordScreenProps {
    onSuccess: () => void
}

const SECRET_DATE = '11.10.2026'

export function PasswordScreen({ onSuccess }: PasswordScreenProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [isWrong, setIsWrong] = useState(false)
    const [isUnlocking, setIsUnlocking] = useState(false)

    const handleSubmit = (date: string) => {
        if (date !== SECRET_DATE) {
            setIsWrong(true)
            return
        }

        setIsWrong(false)
        setIsUnlocking(true)
        setIsOpen(true)

        setTimeout(() => {
            onSuccess()
        }, 2200)
    }

    return (
        <motion.main
            className="
        relative flex min-h-svh
        flex-col items-center justify-center
        overflow-hidden bg-blush px-6 py-12
      "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <Sparkles />

            <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8 text-center">
                <AnimatePresence mode="wait">
                    {!isUnlocking ? (
                        <motion.div
                            key="intro"
                            className="flex flex-col items-center gap-5"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <span className="text-sm tracking-[0.25em] text-rose">
                                MADE WITH LOVE
                            </span>

                            <h1 className="font-display text-4xl font-medium text-text sm:text-5xl">
                                A little surprise
                                <br />
                                <span className="italic text-rose">for you...</span>
                            </h1>

                            <p className="max-w-xs text-sm leading-6 text-text/60">
                                Some things are worth remembering.
                                Enter our special date to discover yours.
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="font-display text-3xl italic text-rose"
                        >
                            A little gift is waiting... ♡
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div
                    animate={
                        isWrong
                            ? { x: [0, -8, 8, -6, 6, 0] }
                            : { x: 0 }
                    }
                    transition={{ duration: 0.4 }}
                >
                    <Envelope isOpen={isOpen} />
                </motion.div>

                {!isUnlocking && (
                    <>
                        <PasswordInput
                            onSubmit={handleSubmit}
                            disabled={isUnlocking}
                        />

                        <AnimatePresence>
                            {isWrong && (
                                <motion.p
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="text-sm text-rose-dark"
                                >
                                    Hmm... try our special day again 💗
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </>
                )}

                <motion.p
                    className="absolute -bottom-24 whitespace-nowrap text-xs tracking-widest text-rose/50"
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    JUST FOR YOU, YANA ♡
                </motion.p>
            </div>
        </motion.main>
    )
}
