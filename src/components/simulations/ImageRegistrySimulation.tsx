import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Box, Globe, Cloud } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function ImageRegistrySimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'auth' | 'push' | 'done'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setPhase('auth')
    setTimeout(() => setPhase('push'), 1000)
    setTimeout(() => setPhase('done'), 3500)
    setTimeout(() => setIsRunning(false), 4500)
  }

  const reset = () => {
    setIsRunning(false)
    setPhase('idle')
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Globe className="h-4 w-4 text-primary" />
            Registry Hub
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Protocol: DOCKER_V2_PUSH</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Push Image
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-between px-16 overflow-hidden bg-grid">
        {/* Source Node */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className={cn(
            "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-300",
            phase !== 'idle' ? "border-primary bg-primary/10 shadow-glow-sm" : "border-border bg-muted/20"
          )}>
            <Box className={cn("h-8 w-8", phase !== 'idle' ? "text-primary" : "text-muted-foreground/30")} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest mono text-muted-foreground">Local.Node</span>
        </div>

        {/* Transmission Line */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-32 h-[1px] bg-border">
          {phase === 'push' && (
            <motion.div
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2 w-12 h-[2px] bg-primary shadow-glow"
            />
          )}
        </div>

        {/* Registry Node */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className={cn(
            "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-500",
            phase === 'done' ? "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.2)]" : "border-border bg-muted/20"
          )}>
            <Cloud className={cn("h-8 w-8", phase === 'done' ? "text-green-500" : "text-muted-foreground/30")} />
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest mono text-muted-foreground">Remote.Hub</span>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className={cn(phase === 'auth' ? "text-primary font-bold" : "text-muted-foreground")}>
            {'>'} authenticating with registry.cosmos.io... [OK]
          </p>
          <p className={cn(phase === 'push' ? "text-primary animate-pulse" : "text-muted-foreground")}>
            [PUSH] sending layer 8f2a...e91 (42MB)
          </p>
          <p className={cn(phase === 'done' ? "text-green-500 font-bold" : "text-muted-foreground")}>
            [DONE] image digest: sha256:c05m0s...123
          </p>
        </div>
      </div>
    </div>
  )
}
