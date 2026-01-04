import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, FileCode, Cpu, Box, CheckCircle2, Hammer } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function CompilationSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'analyzing' | 'compiling' | 'sealing'>('idle')

  const runSimulation = async () => {
    if (isRunning) return
    setIsRunning(true)
    
    setPhase('analyzing')
    await new Promise(resolve => setTimeout(resolve, 800))
    
    setPhase('compiling')
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setPhase('sealing')
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setPhase('idle')
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground uppercase tracking-tighter">
            <Hammer className="h-4 w-4 text-primary" />
            Precision Assembly
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Engine: LLVM_NATIVE_PACKAGER</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Start Build
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-2xl flex items-center justify-between px-16 overflow-hidden">
        
        {/* Step 1: Raw Code (Blueprints) */}
        <div className="z-10 flex flex-col items-center gap-3">
          <div className={cn(
            "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-300 bg-card shadow-lg",
            phase !== 'idle' ? "border-primary" : "border-border opacity-40"
          )}>
            <FileCode className={cn("h-8 w-8", phase !== 'idle' ? "text-primary" : "text-muted-foreground/30")} />
          </div>
          <span className="text-[9px] font-black mono text-muted-foreground uppercase">Blueprints</span>
        </div>

        {/* Path 1 */}
        <div className="flex-1 h-[1px] bg-border mx-4 relative">
          {phase === 'analyzing' && (
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-primary shadow-glow"
            />
          )}
        </div>

        {/* Step 2: The Refinery (Compilation) */}
        <div className="z-10 flex flex-col items-center gap-4">
          <motion.div
            animate={phase === 'compiling' ? { 
              scale: [1, 1.1, 1],
              rotate: [0, 90, 180, 270, 360]
            } : {}}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className={cn(
              "w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 bg-background relative",
              phase === 'compiling' ? "border-primary shadow-glow" : 
              phase === 'sealing' ? "border-green-500 bg-green-500/5" :
              "border-border opacity-40"
            )}
          >
            {phase === 'compiling' ? (
              <Cpu className="h-10 w-10 text-primary" />
            ) : phase === 'sealing' ? (
              <CheckCircle2 className="h-10 w-10 text-green-500" />
            ) : (
              <Cpu className="h-10 w-10 text-muted-foreground/10" />
            )}
          </motion.div>
          <span className="text-[10px] font-bold mono text-foreground uppercase tracking-widest">
            {phase === 'analyzing' ? 'ANALYZING' : phase === 'compiling' ? 'COMPILING' : phase === 'sealing' ? 'VERIFIED' : 'READY'}
          </span>
        </div>

        {/* Path 2 */}
        <div className="flex-1 h-[1px] bg-border mx-4 relative">
          {phase === 'sealing' && (
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.2 }}
              className="absolute top-1/2 -translate-y-1/2 w-4 h-[2px] bg-green-500 shadow-glow"
            />
          )}
        </div>

        {/* Step 3: Finished Good (Packaging) */}
        <div className="z-10 flex flex-col items-center gap-3">
          <motion.div
            animate={phase === 'sealing' ? { y: [0, -5, 0], scale: 1.15 } : { scale: 1 }}
            className={cn(
              "w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-700 bg-card shadow-xl",
              phase === 'sealing' ? "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.3)]" : "border-border opacity-40"
            )}
          >
            <Box className={cn("h-8 w-8", phase === 'sealing' ? "text-green-500" : "text-muted-foreground/30")} />
          </motion.div>
          <span className="text-[9px] font-black mono text-muted-foreground uppercase">Packaged.BIN</span>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="rounded-xl terminal-window p-4 font-mono text-[10px] leading-relaxed shadow-lg h-32">
        <div className="space-y-1 overflow-y-auto">
          <p className={cn(phase !== 'idle' ? "text-primary" : "opacity-30")}>{'>'} analyzer: resolving internal cross-references...</p>
          <p className={cn(phase === 'compiling' || phase === 'sealing' ? "text-blue-400" : "opacity-30")}>
            [COMP] converting AST to native machine instructions...
          </p>
          <p className={cn(phase === 'compiling' || phase === 'sealing' ? "text-blue-400" : "opacity-30")}>
            [LINK] binding shared libraries: kernel32.lib, system.so...
          </p>
          <p className={cn(phase === 'sealing' ? "text-green-500 font-bold" : "opacity-30")}>
            [DONE] artifact sealed. size: 12.4MB. encryption: AES_256.
          </p>
        </div>
      </div>
    </div>
  )
}
