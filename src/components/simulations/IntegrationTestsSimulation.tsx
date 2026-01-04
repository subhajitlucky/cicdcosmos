import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Share2, Network, Activity, Terminal, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function IntegrationTestsSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [activeLink, setActiveLink] = useState<number | null>(null)
  const [status, setStatus] = useState<('idle' | 'validating' | 'passed')[]>(['idle', 'idle', 'idle'])
  const [logs, setLogs] = useState<string[]>([])

  const runSimulation = async () => {
    if (isRunning) return
    setIsRunning(true)
    setStatus(['idle', 'idle', 'idle'])
    setLogs(['[SYSTEM] initializing integration runtime v4.0...'])
    
    const targets = ['REDIS_CACHE', 'POSTGRES_DB', 'AUTH_SERVICE']
    
    for (let i = 0; i < 3; i++) {
      setActiveLink(i)
      setLogs(prev => [...prev, `[LINK] probing handshake: CORE_API <-> ${targets[i]}...`])
      setStatus(prev => { const next = [...prev]; next[i] = 'validating'; return next; })
      
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setStatus(prev => { const next = [...prev]; next[i] = 'passed'; return next; })
      setLogs(prev => [...prev, `[PASS] ${targets[i]} handshake verified. latency: 4ms.`])
    }
    
    setLogs(prev => [...prev, '[DONE] cluster topology verified. all systems operational.'])
    setActiveLink(null)
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setActiveLink(null)
    setStatus(['idle', 'idle', 'idle'])
    setLogs([])
  }

  return (
    <div className="space-y-8 relative">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground uppercase tracking-tighter">
            <Share2 className="h-4 w-4 text-primary" />
            Topology Verification
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Logic: STRUCTURAL_LOAD_v4</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Probe Topology
          </Button>
        </div>
      </div>

      <div className="relative h-72 simulation-stage rounded-2xl flex items-center justify-center bg-grid overflow-hidden p-4">
        <div className="relative w-full max-w-lg h-full flex items-center justify-between px-12">
          
          {/* Main Orchestrator Node */}
          <div className="z-10 flex flex-col items-center gap-4">
            <div className={cn(
              "w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 bg-background/80 backdrop-blur-sm relative",
              isRunning ? "border-primary shadow-glow animate-pulse" : "border-border"
            )}>
              <Network className={cn("h-8 w-8 transition-colors duration-500", isRunning ? "text-primary" : "text-muted-foreground/20")} />
              {isRunning && (
                <div className="absolute -inset-2 border border-primary/20 rounded-3xl animate-ping opacity-20" />
              )}
            </div>
            <span className="text-[10px] font-black mono text-foreground tracking-widest uppercase">Core.API</span>
          </div>

          {/* Dynamic Interconnects */}
          <div className="absolute inset-0 flex flex-col justify-center gap-14 items-center pointer-events-none">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-40 h-[1px] bg-border/50 relative left-8">
                <AnimatePresence>
                  {activeLink === i && (
                    <motion.div 
                      initial={{ left: '0%', opacity: 0 }}
                      animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="absolute top-1/2 -translate-y-1/2 w-6 h-[2px] bg-primary shadow-glow"
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Dependency Cloud */}
          <div className="flex flex-col gap-6">
            {['DB', 'CACHE', 'AUTH'].map((name, i) => (
              <div key={name} className="flex flex-col items-center gap-2">
                <motion.div
                  animate={{ 
                    borderColor: status[i] === 'passed' ? 'rgb(34, 197, 94)' : status[i] === 'validating' ? 'hsl(var(--primary))' : 'hsl(var(--border))'
                  }}
                  className={cn(
                    "w-10 h-10 rounded-xl border-2 flex items-center justify-center bg-card transition-all duration-500 shadow-xl",
                    status[i] === 'passed' && "bg-green-500/5 shadow-[0_0_20px_rgba(34,197,94,0.2)]",
                    status[i] === 'validating' && "animate-pulse border-primary"
                  )}
                >
                  <Activity className={cn("h-5 w-5", status[i] === 'passed' ? "text-green-500" : "text-muted-foreground/30")} />
                  {status[i] === 'passed' && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1.5 -right-1.5">
                      <CheckCircle2 className="h-4 w-4 text-green-500 bg-background rounded-full fill-background" />
                    </motion.div>
                  )}
                </motion.div>
                <span className="text-[8px] font-black mono uppercase text-muted-foreground">{name}</span>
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
            <span className="terminal-text-muted uppercase font-bold tracking-widest">Topology_Report_v4</span>
          </div>
          <span className="text-zinc-600 uppercase">CLUSTER_LINK</span>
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