
import { motion } from 'motion/react'
import { Heart, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'

interface BirthdayLetterProps {
    onContinue: () => void
}

export function BirthdayLetter({ onContinue }: BirthdayLetterProps) {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-blush px-4 py-16 sm:px-8">
            {/* Decorative elements */}
            <motion.div
                className="pointer-events-none absolute left-[8%] top-[12%] text-pink-muted"
                animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
                <Heart size={24} fill="currentColor" />
            </motion.div>

            <motion.div
                className="pointer-events-none absolute bottom-[12%] right-[9%] text-rose"
                animate={{ y: [0, 10, 0], rotate: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
                <Sparkles size={30} />
            </motion.div>

            {/* Letter */}
            <motion.article
                initial={{ opacity: 0, y: 45, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="relative w-full max-w-2xl rounded-sm border border-pink-muted/50 bg-cream px-6 py-10 shadow-[0_20px_60px_rgba(167,93,123,0.13)] sm:px-12 sm:py-14"
            >
                {/* Paper decoration */}
                <div className="pointer-events-none absolute inset-3 border border-pink-muted/30" />

                <div className="relative z-10">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="mb-4 text-center font-body text-[10px] uppercase tracking-[0.3em] text-rose"
                    >
                        A little letter from the heart
                    </motion.p>

                    <h1 className="mb-8 text-center font-display text-4xl italic text-text sm:text-5xl">
                        For my Yana
                        <span className="ml-2 text-rose">♡</span>
                    </h1>

                    <div className="space-y-5 font-body text-sm leading-8 text-text/90 sm:text-base sm:leading-9">
                        <p className="font-display text-2xl italic text-rose-dark sm:text-3xl">
                            С совершеннолетием, моя любимая бэйба!
                        </p>

                        <p>
                            Я тебя очень-очень сильно люблю. Мы с тобой не так уж и долго
                            вместе, но иногда такое чувство, будто знакомы уже целую вечность.
                        </p>

                        <p>
                            Мне кажется, мы с тобой невероятно похожи — начиная от вкусов в
                            музыке и заканчивая какими-то жизненными принципами. Мне безумно
                            нравится проводить с тобой время. С тобой мне спокойно, комфортно
                            и по-настоящему хорошо. Такое чувство, что мы уже успели стать
                            друг для друга родными людьми.
                        </p>

                        <p>
                            Я обожаю наши разговоры, то, как мы сплетничаем обо всех, угараем
                            с какой-нибудь ерунды и можем смеяться буквально над чем угодно.
                            Мне нравится смешить тебя, видеть твою улыбку и знать, что мы
                            можем быть собой рядом друг с другом.
                        </p>

                        <p>
                            Я хочу, чтобы ты всегда помнила: я очень тебя люблю и хочу
                            поддерживать тебя во всём. Чтобы ни происходило, ты можешь
                            рассчитывать на меня. Я хочу разделять с тобой не только
                            счастливые моменты, но и помогать тебе, когда бывает непросто.
                        </p>

                        <p>
                            Спасибо тебе за то, что ты есть в моей жизни. Я очень дорожу нами
                            и всем, что у нас есть.
                        </p>
                    </div>

                    <div className="my-9 flex items-center justify-center gap-3">
                        <span className="h-px w-12 bg-pink-muted" />
                        <Heart size={16} className="text-rose" fill="currentColor" />
                        <span className="h-px w-12 bg-pink-muted" />
                    </div>

                    <div className="text-center">
                        <p className="font-display text-2xl italic text-rose-dark sm:text-3xl">
                            С днём рождения, моя Яна.
                        </p>
                        <p className="mt-2 font-display text-xl italic text-text">
                            Люблю тебя. ♡
                        </p>
                        <p className="mt-6 font-script text-3xl text-rose">
                            Твой кролик
                        </p>
                    </div>
                </div>
            </motion.article>

            {/* Continue button */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.7 }}
                className="absolute bottom-5 left-0 right-0 flex justify-center px-4"
            >
                <Button onClick={onContinue}>
                    Continue our story ♡
                </Button>
            </motion.div>
        </main>
    )
}
