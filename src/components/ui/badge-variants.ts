import { cva } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-bold transition-all duration-300',
  {
    variants: {
      variant: {
        default: 'bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20',
        secondary: 'bg-secondary/50 text-secondary-foreground border border-border hover:bg-secondary/70',
        destructive: 'bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20',
        outline: 'text-foreground border-2 border-border hover:border-primary/30',
        success: 'bg-green-500/10 text-green-500 border border-green-500/20 hover:bg-green-500/20',
        warning: 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 hover:bg-yellow-500/20',
        info: 'bg-blue-500/10 text-blue-500 border border-blue-500/20 hover:bg-blue-500/20'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)
