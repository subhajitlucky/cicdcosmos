import { cn } from '../../lib/utils'

interface CodeProps {
  code: string
  language?: string
  className?: string
}

export function Code({ code, className }: CodeProps) {
  return (
    <pre className={cn(
      'bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono',
      'border border-border text-foreground',
      className
    )}>
      <code>{code}</code>
    </pre>
  )
}
