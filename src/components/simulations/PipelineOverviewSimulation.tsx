import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Box, CheckCircle2, Activity, Terminal, Rocket } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function PipelineOverviewSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [currentStage, setCurrentStage] = useState(-1)
  
  const stages = [
    { name: 'Build', id: 'PHASE_01', icon: Box },
    { name: 'Verify', id: 'PHASE_02', icon: Activity },
    { name: 'Stage', id: 'PHASE_03', icon: Terminal },
    { name: 'Release', id: 'PHASE_04', icon: Rocket }
  ]

  const runSimulation = () => {
    setIsRunning(true)
    setCurrentStage(0)
    
    stages.forEach((_, index) => {
      setTimeout(() => {
        setCurrentStage(index)
        if (index === stages.length - 1) {
          setTimeout(() => setIsRunning(false), 1500)
        }
      }, (index + 1) * 1200)
    })
  }

  const reset = () => {
    setIsRunning(false)
    setCurrentStage(-1)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between relative z-10">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Activity className="h-4 w-4 text-primary" />
            End-to-End Orchestration
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Protocol: FULL_LIFECYCLE_RUN_882</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Execute
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-between px-8 bg-grid overflow-hidden">
        {stages.map((stage, index) => {
          const Icon = stage.icon
          const isActive = index === currentStage
          const isCompleted = index < currentStage
          

          return (
            <div key={stage.id} className="flex items-center flex-1 last:flex-none group">
              <motion.div
                animate={{
                  scale: isActive ? 1.05 : 1,
                  borderColor: isCompleted ? 'rgb(34, 197, 94)' : isActive ? 'hsl(var(--primary))' : 'hsl(var(--border))'
                }}
                className={cn(
                  "w-full h-24 rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-500 relative z-10 bg-card/80 backdrop-blur-sm shadow-xl",
                  isCompleted ? "bg-green-500/5 shadow-[0_0_20px_rgba(34,197,94,0.1)]" : 
                  isActive ? "bg-primary/5 shadow-glow-sm" : 
                  "bg-muted/10 opacity-40"
                )}
              >
                <Icon className={cn("h-6 w-6 mb-2 transition-colors duration-500", 
                  isCompleted ? "text-green-500" : 
                  isActive ? "text-primary animate-pulse" : 
                  "text-muted-foreground/30"
                )} />
                <span className={cn("text-[9px] font-black uppercase tracking-tighter mono transition-colors", 
                  isCompleted ? "text-green-500" : "text-muted-foreground"
                )}>
                  {stage.name}
                </span>
                
                {isCompleted && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-2 -right-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 bg-card rounded-full fill-background" />
                  </motion.div>
                )}
              </motion.div>
              
              {index < stages.length - 1 && (
                <div className="flex-1 h-[1px] bg-border relative mx-2">
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ left: '0%', opacity: 0 }}
                        animate={{ left: '100%', opacity: [0, 1, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-primary shadow-glow"
                      />
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} orchestrator: initializing sequence standard_v2...</p>
          <p className={cn(currentStage >= 0 ? "text-primary" : "opacity-30")}>[01] emitting artifacts... [OK]</p>
          <p className={cn(currentStage >= 1 ? "text-primary" : "opacity-30")}>[02] quality gate passed. security audit clear.</p>
          <p className={cn(currentStage >= 2 ? "text-primary" : "opacity-30")}>[03] environment promotion to STAGING...</p>
          <p className={cn(currentStage >= 3 ? "text-green-500 font-bold" : "opacity-30")}>[04] production synchronization successful.</p>
        </div>
      </div>
    </div>
  )
}