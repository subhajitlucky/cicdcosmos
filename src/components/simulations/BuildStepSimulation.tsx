import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Package, FileCode, CheckCircle2, Cpu, Box, Activity } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function BuildStepSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [step, setStep] = useState<'idle' | 'deps' | 'compile' | 'emit'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setStep('deps')
    
    setTimeout(() => setStep('compile'), 1200)
    setTimeout(() => setStep('emit'), 3200)
    setTimeout(() => setIsRunning(false), 4500)
  }

  const reset = () => {
    setIsRunning(false)
    setStep('idle')
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Cpu className="h-4 w-4 text-primary" />
            Artifact Refinery
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Compiler: LLVM_CORE_V8</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Initialize Build
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-xl flex items-center justify-between px-12 overflow-hidden">
        {/* Source Code Input */}
        <div className="z-10 flex flex-col items-center gap-3">
          <div className={cn(
            "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-300 bg-background/80 backdrop-blur-sm",
            step !== 'idle' ? "border-primary bg-primary/5 shadow-glow-sm" : "border-border opacity-40"
          )}>
            <FileCode className={cn("h-8 w-8", step !== 'idle' ? "text-primary" : "text-muted-foreground/30")} />
          </div>
          <span className="text-[9px] font-black mono text-muted-foreground uppercase">Src.Main</span>
        </div>

        {/* Processing Core */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <motion.div
            animate={
              step === 'deps' ? { rotate: 360 } :
              step === 'compile' ? { scale: [1, 1.1, 1], rotate: [0, -10, 10, 0] } : {}
            }
            transition={{ repeat: Infinity, duration: step === 'deps' ? 4 : 1.5 }}
            className={cn(
              "w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-500 bg-background/90 backdrop-blur-sm shadow-2xl",
              step === 'deps' ? "border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]" : 
              step === 'compile' ? "border-primary shadow-[0_0_40px_rgba(59,130,246,0.4)] animate-pulse" :
              step === 'emit' ? "border-green-500/50 bg-green-500/5" : "border-border"
            )}
          >
            <AnimatePresence mode="wait">
              {step === 'idle' && <Activity key="idle" className="h-10 w-10 text-muted-foreground/10" />}
              {step === 'deps' && <Package key="deps" className="h-10 w-10 text-blue-500 animate-bounce" />}
              {step === 'compile' && <Activity key="compile" className="h-10 w-10 text-primary" />}
              {step === 'emit' && <CheckCircle2 key="emit" className="h-10 w-10 text-green-500" />}
            </AnimatePresence>
          </motion.div>
          <span className="text-[10px] font-bold mono text-foreground uppercase tracking-widest">
            {step === 'idle' ? 'STANDBY' : step === 'deps' ? 'RESOLVING' : step === 'compile' ? 'REFINING' : 'READY'}
          </span>
        </div>

        {/* Artifact Emission */}
        <div className="z-10 flex flex-col items-center gap-3">
          <motion.div
            animate={step === 'emit' ? { y: [0, -5, 0], scale: 1.1 } : { scale: 1 }}
            className={cn(
              "w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-700 bg-background/80 backdrop-blur-sm",
              step === 'emit' ? "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.3)]" : "border-border opacity-40"
            )}
          >
            <Box className={cn("h-8 w-8", step === 'emit' ? "text-green-500" : "text-muted-foreground/30")} />
          </motion.div>
          <span className="text-[9px] font-black mono text-muted-foreground uppercase">Bin.Package</span>
        </div>

        {/* Transmission Lines */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-24">
          <div className="w-full flex justify-between h-[1px]">
            <div className="flex-1 bg-border/50 relative">
              {step === 'deps' && (
                <motion.div 
                  initial={{ left: '0%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-blue-500 shadow-glow"
                />
              )}
            </div>
            <div className="w-24 h-1" />
            <div className="flex-1 bg-border/50 relative">
              {step === 'emit' && (
                <motion.div 
                  initial={{ left: '0%' }}
                  animate={{ left: '100%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-green-500 shadow-glow"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="rounded-xl terminal-window p-4 font-mono text-[10px] leading-relaxed shadow-lg overflow-hidden h-32 flex flex-col">
        <div className="flex items-center justify-between mb-2 border-b border-border/50 pb-2">
          <span className="terminal-text-muted uppercase font-bold tracking-widest">Build_Log_Stream</span>
          <span className="text-zinc-600">v2.4.0</span>
        </div>
        <div className="space-y-1 overflow-y-auto">
          <p className={cn(step !== 'idle' ? "text-primary" : "opacity-30")}>{'>'} core: processing 142 source files...</p>
          <p className={cn(step === 'deps' || step === 'compile' || step === 'emit' ? "text-blue-400" : "opacity-30")}>
            [DEP] linking native modules: node_sqlite3, fsevents...
          </p>
          <p className={cn(step === 'compile' || step === 'emit' ? "text-primary" : "opacity-30")}>
            [COMP] optimizing bytecode for PRODUCTION runtime...
          </p>
          <p className={cn(step === 'emit' ? "text-green-500 font-bold" : "opacity-30")}>
            [DONE] emission successful. artifact digest: 8f2a...e91
          </p>
        </div>
      </div>
    </div>
  )
}