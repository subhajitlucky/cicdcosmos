import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed relative overflow-hidden group',
          {
            'bg-primary text-primary-foreground shadow-glow hover:shadow-glow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]': variant === 'default',
            'bg-destructive text-destructive-foreground shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]': variant === 'destructive',
            'border-2 border-input bg-background hover:bg-accent hover:border-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] shadow-card hover:shadow-card-hover': variant === 'outline',
            'bg-secondary text-secondary-foreground shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]': variant === 'secondary',
            'hover:bg-accent hover:text-accent-foreground hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]': variant === 'ghost',
            'text-primary underline-offset-4 hover:underline decoration-2 hover:translate-x-1': variant === 'link',
            'h-9 px-4 py-2 text-sm': size === 'default',
            'h-8 rounded-lg px-3 text-xs': size === 'sm',
            'h-10 px-6 text-sm': size === 'lg',
            'h-9 w-9 p-0 rounded-lg': size === 'icon'
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
