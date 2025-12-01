import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  selected?: boolean
}

export default function Card({ children, className, onClick, selected }: CardProps) {
  return (
    <div
      className={cn(
        'card cursor-pointer transition-all duration-200',
        selected && 'ring-2 ring-primary-500 bg-primary-50',
        onClick && 'hover:shadow-md hover:scale-105',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

