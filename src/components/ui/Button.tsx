
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode
}

export function Button({ children, className = '', ...props }: ButtonProps) {
    return (
        <button
            className={`
        rounded-full
        bg-rose
        px-8 py-3
        font-body
        text-sm font-semibold
        text-white
        shadow-lg shadow-pink-muted/30
        transition-all duration-300
        hover:-translate-y-1
        hover:bg-rose-dark
        hover:shadow-xl
        active:scale-95
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${className}
      `}
            {...props}
        >
            {children}
        </button>
    )
}
