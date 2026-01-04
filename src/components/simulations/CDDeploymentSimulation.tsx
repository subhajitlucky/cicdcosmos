import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Server, Globe, Box, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function CDDeploymentSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'staging' | 'production'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setPhase('staging')
    
    setTimeout(() => setPhase('production'), 2000)
    setTimeout(() => setIsRunning(false), 3500)
  }

  const reset = () => {
    setIsRunning(false)
    setPhase('idle')
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            Deployment Flow
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1">STRATEGY: CONTINUOUS_DELIVERY</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8 rounded-md">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 rounded-md shadow-lg shadow-primary/20">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Deploy
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-between px-10 overflow-hidden">
        {/* Step 1: CI Artifact */}
        <div className="z-10 flex flex-col items-center gap-2">
          <div className={cn(
            "w-12 h-12 rounded-lg border flex items-center justify-center transition-all duration-300",
            phase !== 'idle' ? "border-primary bg-primary/10 shadow-glow-sm" : "border-border bg-muted/40"
          )}>
            <Box className={cn("h-6 w-6", phase !== 'idle' ? "text-primary" : "text-muted-foreground/60")} />
          </div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">Build</span>
        </div>

        {/* Path 1 */}
        <div className="flex-1 h-[1px] bg-border mx-2 relative">
          {phase === 'staging' && (
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-primary shadow-glow"
            />
          )}
        </div>

        {/* Step 2: Staging */}
        <div className="z-10 flex flex-col items-center gap-2">
          <div className={cn(
            "w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-500",
            phase === 'staging' ? "border-primary bg-primary/10 animate-pulse" : 
            phase === 'production' ? "border-green-500 bg-green-500/10" : "border-border bg-muted/40"
          )}>
            <Server className={cn("h-7 w-7", 
              phase === 'staging' ? "text-primary" : 
              phase === 'production' ? "text-green-500" : "text-muted-foreground/60"
            )} />
          </div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">Staging</span>
        </div>

        {/* Path 2 */}
        <div className="flex-1 h-[1px] bg-border mx-2 relative">
          {phase === 'production' && (
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.5 }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
            />
          )}
        </div>

        {/* Step 3: Production */}
        <div className="z-10 flex flex-col items-center gap-2">
          <div className={cn(
            "w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-700",
            phase === 'production' ? "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.2)]" : "border-border bg-muted/40"
          )}>
            <Globe className={cn("h-8 w-8", phase === 'production' ? "text-green-500" : "text-muted-foreground/60")} />
          </div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">Production</span>
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1">
          <p className={cn(phase === 'staging' ? "text-primary" : "text-muted-foreground text-muted-foreground")}>
            [CD] initiating deployment to environment: STAGING
          </p>
          <p className={cn(phase === 'production' ? "text-green-500 font-bold" : "text-muted-foreground text-muted-foreground")}>
            [CD] validation successful. Shifting 100% traffic to PRODUCTION.
          </p>
        </div>
        <AnimatePresence>
          {phase === 'production' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 flex items-center gap-2 text-green-500"
            >
              <CheckCircle2 className="h-3 w-3" />
              <span>STABLE_RELEASE_V1.2.0_ACTIVE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
