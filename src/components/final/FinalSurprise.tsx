
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Heart, MailOpen, Sparkles } from 'lucide-react'

export default function FinalSurprise() {
    const [isOpened, setIsOpened] = useState(false)

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFF5F7] to-[#FFF9F1] px-5 py-16 text-[#49333F]">

            {/* Background decorations */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                    transition={{ duration: 7, repeat: Infinity }}
                    className="absolute left-[10%] top-[15%] text-[#EAB8C9]/60"
                >
                    <Heart size={28} />
                </motion.div>

                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute right-[12%] top-[25%] text-[#C77B98]/50"
                >
                    <Sparkles size={30} />
                </motion.div>

                <Heart className="absolute bottom-[15%] left-[15%] text-[#EAB8C9]/40" size={20} />
                <Sparkles className="absolute bottom-[20%] right-[15%] text-[#C77B98]/40" size={24} />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-lg text-center">

                <AnimatePresence mode="wait">
                    {!isOpened ? (
                        <motion.div
                            key="envelope"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: -20 }}
                            transition={{ duration: 0.7 }}
                        >
                            <p className="mb-5 text-xs uppercase tracking-[0.4em] text-[#C77B98]">
                                The last little surprise
                            </p>

                            <h1 className="mb-12 font-display text-4xl italic sm:text-5xl">
                                One last thing...
                            </h1>

                            <motion.button
                                onClick={() => setIsOpened(true)}
                                whileHover={{ scale: 1.04, y: -5 }}
                                whileTap={{ scale: 0.96 }}
                                className="group mx-auto flex w-full max-w-[280px] flex-col items-center"
                            >
                                <motion.div
                                    animate={{ y: [0, -8, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="relative flex aspect-[1.4] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#EAB8C9] bg-gradient-to-br from-[#F9DDE7] to-[#EAB8C9] shadow-xl"
                                >
                                    <div className="absolute inset-x-0 top-0 h-1/2 border-b border-[#C77B98]/30 bg-white/10" />

                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/60 bg-[#FFF5F7]/80 shadow-md">
                                            <Heart fill="#C77B98" color="#C77B98" size={27} />
                                        </div>
                                    </div>

                                    <MailOpen
                                        size={18}
                                        className="absolute bottom-4 right-4 text-[#A75D7B]/60"
                                    />
                                </motion.div>

                                <span className="mt-7 text-sm font-medium tracking-widest text-[#A75D7B] transition group-hover:text-[#49333F]">
                                    OPEN YOUR LETTER ♡
                                </span>
                            </motion.button>

                            <p className="mt-8 text-sm text-rose-dark/70 font-jost">
                                Небольшое сообщение специально для тебя
                            </p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="letter"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9 }}
                            className="w-full"
                        >
                            <div className="mb-7 flex justify-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1, rotate: [0, -8, 8, 0] }}
                                    transition={{ duration: 0.8 }}
                                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F9DDE7]"
                                >
                                    <Heart fill="#C77B98" color="#C77B98" size={29} />
                                </motion.div>
                            </div>

                            <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[#C77B98]">
                                Made with love
                            </p>

                            <h1 className="mb-8 font-display text-4xl italic sm:text-5xl">
                                Для любимой девочки ♡
                            </h1>

                            <div className="rounded-2xl border border-[#EAB8C9]/60 bg-white/70 p-6 text-left shadow-xl shadow-[#C77B98]/10 sm:p-9">
                                <div className="space-y-5 text-sm leading-7 text-[#49333F]/90 sm:text-base sm:leading-8">

                                    <p>
                                        Вот такой небольшой сюрприз у меня получился для тебя! ♡
                                    </p>

                                    <p>
                                        Мы с ChatGPT очень старались создать этот маленький мир,
                                        чтобы подарить тебе приятные эмоции и сделать твой день
                                        чуточку особенным.
                                    </p>

                                    <p>
                                        Я очень надеюсь, что тебе понравилось и ты почувствовала,
                                        сколько любви и стараний вложено в этот подарок.
                                    </p>

                                    <p>
                                        Я очень сильно тебя люблю и ещё раз поздравляю с твоим
                                        18-летием, моя любимая бэйба!
                                    </p>

                                    <p>
                                        Спасибо, что ты есть в моей жизни. ♡
                                    </p>
                                </div>

                                <div className="my-7 h-px bg-gradient-to-r from-transparent via-[#EAB8C9] to-transparent" />

                                <p className="text-right font-display text-2xl italic text-[#A75D7B]">
                                    Люблю тебя, твой Данил Субботен.
                                </p>
                            </div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="mt-10"
                            >
                                <p className="font-display text-3xl italic text-[#A75D7B]">
                                    Forever yours ♡
                                </p>

                                <p className="mt-3 text-xs tracking-[0.3em] text-[#C77B98]/70">
                                    THE END OF OUR LITTLE WORLD
                                </p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    )
}
