import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, AlertCircle, XCircle, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function PipelineFailuresSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'executing' | 'fatal'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setPhase('executing')
    setTimeout(() => {
      setPhase('fatal')
      setIsRunning(false)
    }, 2000)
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
            <AlertCircle className="h-4 w-4 text-red-500" />
            Fatal Abort Signal
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Logic: STRICT_GATE_FAILURE</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 bg-red-600 hover:bg-red-700 text-white shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Execute
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-center p-8 bg-grid overflow-hidden">
        <div className="relative w-full max-w-md h-[2px] bg-border">
          {/* Signal Pulse */}
          {phase === 'executing' && (
            <motion.div
              initial={{ left: '0%' }}
              animate={{ left: '50%' }}
              transition={{ duration: 2, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2 w-12 h-[2px] bg-primary shadow-glow"
            />
          )}

          {/* Nodes */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-lg border-2 border-primary bg-primary/10 flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <span className="text-[8px] mono font-black uppercase tracking-widest">Build</span>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
            <motion.div
              animate={phase === 'fatal' ? { 
                scale: [1, 1.2, 1],
                borderColor: 'rgb(239, 68, 68)'
              } : {}}
              className={cn(
                "w-16 h-16 rounded-2xl border-4 bg-card flex items-center justify-center transition-all duration-500 relative z-10",
                phase === 'fatal' ? "border-red-500 bg-red-500/10 shadow-[0_0_30px_rgba(239,68,68,0.4)]" : "border-border"
              )}
            >
              {phase === 'fatal' ? (
                <XCircle className="h-10 w-10 text-red-500" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-zinc-800" />
              )}
            </motion.div>
            <span className={cn("text-[9px] mono font-black uppercase tracking-widest", phase === 'fatal' ? "text-red-500" : "text-muted-foreground")}>Check_Gate</span>
          </div>

          <div className="absolute top-1/2 right-0 -translate-y-1/2 flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-lg border-2 border-border bg-muted/20 flex items-center justify-center opacity-30">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
            </div>
            <span className="text-[8px] mono font-black uppercase tracking-widest opacity-30">Deploy</span>
          </div>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} runner: initializing stage validation...</p>
          {phase === 'fatal' && (
            <>
              <p className="text-red-400 font-bold">[FAIL] health check failed: endpoint unreachable.</p>
              <p className="text-red-500 font-black underline">[FATAL] circuit breaker activated. stopping pipeline.</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
