import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Package, CheckCircle2, Terminal, Server, Globe } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function DepInstallSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [step, setStep] = useState<number>(0)
  const [logs, setLogs] = useState<string[]>([])

  const deps = [
    { name: 'react', version: '18.2.0' },
    { name: 'typescript', version: '5.0.4' },
    { name: 'tailwindcss', version: '3.3.0' },
    { name: 'framer-motion', version: '10.12.4' }
  ]

  const runSimulation = async () => {
    if (isRunning) return
    setIsRunning(true)
    setLogs(['[NPM] initializing secure resolver...'])
    
    await new Promise(resolve => setTimeout(resolve, 600))
    setLogs(prev => [...prev, '[NPM] scanning package.json: 4 dependencies found.'])

    for (let i = 0; i < deps.length; i++) {
      setStep(i + 1)
      setLogs(prev => [...prev, `[GET] ${deps[i].name}@${deps[i].version} from registry...`])
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    
    setStep(5)
    setLogs(prev => [...prev, '[NPM] verifying SHA512 integrity...', '[DONE] dependency tree locked.'])
    setTimeout(() => setIsRunning(false), 500)
  }

  const reset = () => {
    setIsRunning(false)
    setStep(0)
    setLogs([])
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground uppercase tracking-tighter">
            <Package className="h-4 w-4 text-primary" />
            Inventory Logistics
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Resolver: CI_IMMUTABLE_INST_v2</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Resolve Manifest
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-2xl flex flex-col items-center justify-center p-8 overflow-hidden">
        
        {/* Registry & Client Nodes */}
        <div className="w-full flex items-center justify-between px-12 z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-xl border-2 border-primary bg-primary/5 flex items-center justify-center shadow-glow">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <span className="text-[9px] font-black mono text-muted-foreground uppercase">Registry.IO</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className={cn(
              "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-500 bg-card shadow-xl relative",
              step > 0 ? "border-primary" : "border-border"
            )}>
              <Server className={cn("h-8 w-8", step > 0 ? "text-primary" : "text-muted-foreground/30")} />
              {isRunning && (
                <div className="absolute -top-1 -right-1">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse border-2 border-background" />
                </div>
              )}
            </div>
            <span className="text-[9px] font-black mono text-muted-foreground uppercase tracking-widest">Local.Runner</span>
          </div>
        </div>

        {/* Transmission Path */}
        <div className="absolute top-[4.5rem] left-1/2 -translate-x-1/2 w-full px-40 h-[1px] bg-border/50">
          <AnimatePresence>
            {isRunning && step < 5 && (
              <motion.div
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-primary shadow-glow"
              >
                <Package className="h-3 w-3 text-primary absolute -top-4 left-1/2 -translate-x-1/2" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Local Store Display */}
        <div className="mt-12 w-full max-w-md">
          <div className="grid grid-cols-4 gap-3">
            {deps.map((dep, i) => (
              <div key={dep.name} className="flex flex-col items-center gap-2">
                <motion.div
                  animate={step > i ? { 
                    scale: [1, 1.1, 1],
                    borderColor: 'rgb(34, 197, 94)'
                  } : {}}
                  className={cn(
                    "w-full h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-500",
                    step > i ? "bg-green-500/10 border-green-500 shadow-glow-sm" : "bg-muted/20 border-border opacity-30"
                  )}
                >
                  <CheckCircle2 className={cn("h-4 w-4", step > i ? "text-green-500" : "text-muted-foreground/20")} />
                </motion.div>
                <span className="text-[8px] mono font-bold truncate w-full text-center">{dep.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="rounded-xl terminal-window p-4 font-mono text-[10px] leading-relaxed shadow-lg h-36 flex flex-col">
        <div className="flex items-center justify-between mb-2 border-b border-border/50 pb-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-3 w-3 text-primary" />
            <span className="terminal-text-muted uppercase font-bold tracking-widest">Resolver_Logs</span>
          </div>
          <span className="text-zinc-600">v2.4.0</span>
        </div>
        <div className="space-y-1 overflow-y-auto">
          {logs.map((log, i) => (
            <div key={i} className={cn(
              "transition-all duration-200",
              i === logs.length - 1 ? "text-primary font-bold" : "text-zinc-400"
            )}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}