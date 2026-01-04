import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, User, CheckCircle2, FlaskConical, GitMerge, Terminal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function CIIntegrationSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'merge' | 'test' | 'pass'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setPhase('merge')
    
    setTimeout(() => setPhase('test'), 1200)
    setTimeout(() => setPhase('pass'), 3200)
    setTimeout(() => setIsRunning(false), 4200)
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
            <GitMerge className="h-4 w-4 text-primary" />
            CI Lifecycle
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1">PIPELINE_ID: CI_VERIFY_422</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8 rounded-md">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 rounded-md shadow-lg shadow-primary/20">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Execute
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-between px-10 overflow-hidden">
        {/* Step 1: Local Developer */}
        <div className="z-10 flex flex-col items-center gap-2">
          <div className={cn(
            "w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-300 bg-background/80 backdrop-blur-sm",
            phase !== 'idle' ? "border-primary bg-primary/10 shadow-glow-sm" : "border-border bg-muted/20"
          )}>
            <User className={cn("h-7 w-7", phase !== 'idle' ? "text-primary" : "text-muted-foreground/40")} />
          </div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">Local Dev</span>
        </div>

        {/* Path 1: Dev -> CI Engine */}
        <div className="flex-1 h-[1px] bg-border mx-4 relative">
          {phase === 'merge' && (
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-primary shadow-glow"
            />
          )}
        </div>

        {/* Step 2: Central CI Engine */}
        <div className="z-10 flex flex-col items-center gap-2">
          <motion.div
            animate={
              phase === 'test' ? { 
                borderColor: ['hsl(var(--border))', 'hsl(var(--primary))', 'hsl(var(--border))'],
                scale: [1, 1.05, 1]
              } : 
              phase === 'pass' ? { borderColor: 'rgb(34, 197, 94)' } : {}
            }
            transition={{ repeat: phase === 'test' ? Infinity : 0, duration: 2 }}
            className={cn(
              "w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 bg-background/80 backdrop-blur-sm shadow-xl",
              phase === 'idle' ? "border-border" : 
              phase === 'merge' ? "border-primary" :
              phase === 'test' ? "border-primary/50" : "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
            )}
          >
            <AnimatePresence mode="wait">
              {phase === 'idle' && <Terminal key="idle" className="h-8 w-8 text-muted-foreground/40" />}
              {phase === 'merge' && <GitMerge key="merge" className="h-8 w-8 text-primary animate-pulse" />}
              {phase === 'test' && <FlaskConical key="test" className="h-8 w-8 text-primary animate-bounce" />}
              {phase === 'pass' && <CheckCircle2 key="pass" className="h-8 w-8 text-green-500" />}
            </AnimatePresence>
          </motion.div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">CI.Engine</span>
        </div>

        {/* Path 2: CI Engine -> Main Branch */}
        <div className="flex-1 h-[1px] bg-border mx-4 relative">
          {phase === 'pass' && (
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
            />
          )}
        </div>

        {/* Step 3: Main Branch Target */}
        <div className="z-10 flex flex-col items-center gap-2">
          <div className={cn(
            "px-4 py-3 rounded-xl border-2 flex items-center justify-center transition-all duration-500 bg-background/80 backdrop-blur-sm",
            phase === 'pass' ? "border-green-500 text-green-500 bg-green-500/5 shadow-[0_0_15px_rgba(34,197,94,0.2)]" : "border-border text-muted-foreground/40"
          )}>
            <span className="text-[10px] font-black uppercase tracking-widest mono">Main Branch</span>
          </div>
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="rounded-xl terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1">
          <p className={cn(phase === 'merge' ? "text-blue-400" : "text-muted-foreground")}>
            {'>'} git commit -m "feat: core engine" && git push
          </p>
          <p className={cn(phase === 'test' ? "text-blue-400" : "text-muted-foreground")}>
            {'>'} exec: npm test --suite=integration
          </p>
          <p className={cn(phase === 'pass' ? "text-green-400 font-bold" : "text-muted-foreground")}>
            {'>'} STATUS: SUCCESS. Committing to HEAD.
          </p>
        </div>
      </div>
    </div>
  )
}