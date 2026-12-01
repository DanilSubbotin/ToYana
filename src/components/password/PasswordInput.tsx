
import { useState } from 'react'
import { motion } from 'motion/react'

interface PasswordInputProps {
    onSubmit: (date: string) => void
    disabled?: boolean
}

export function PasswordInput({
    onSubmit,
    disabled = false,
}: PasswordInputProps) {
    const [date, setDate] = useState('')

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        onSubmit(date)
    }

    const handleChange = (value: string) => {
        const digits = value.replace(/\D/g, '').slice(0, 8)

        let formatted = digits

        if (digits.length > 4) {
            formatted = `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`
        } else if (digits.length > 2) {
            formatted = `${digits.slice(0, 2)}.${digits.slice(2)}`
        }

        setDate(formatted)
    }

    return (
        <motion.form
            onSubmit={handleSubmit}
            className="flex w-full max-w-xs flex-col gap-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
        >
            <input
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="DD.MM.YYYY"
                value={date}
                onChange={(event) => handleChange(event.target.value)}
                disabled={disabled}
                maxLength={10}
                className="
          w-full rounded-full
          border border-pink-muted/60
          bg-white/70
          px-5 py-3
          text-center text-sm tracking-widest
          text-text placeholder:text-pink-muted
          outline-none
          transition-all duration-300
          focus:border-rose
          focus:ring-4 focus:ring-pink-muted/20
        "
            />

            <button
                type="submit"
                disabled={disabled || date.length !== 10}
                className="
          rounded-full bg-rose px-8 py-3
          text-sm font-semibold text-white
          shadow-lg shadow-pink-muted/30
          transition-all duration-300
          hover:bg-rose-dark
          active:scale-95
          disabled:cursor-not-allowed disabled:opacity-50
        "
            >
                Unlock your gift ♡
            </button>
        </motion.form>
    )
}
