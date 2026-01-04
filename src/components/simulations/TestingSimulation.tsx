import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, CheckCircle2, ShieldCheck, Activity, Terminal } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function TestingSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'unit' | 'integ' | 'e2e' | 'done'>('idle')
  const [logs, setLogs] = useState<string[]>([])

  const runSimulation = async () => {
    if (isRunning) return
    setIsRunning(true)
    setLogs(['[JEST] discovered 142 test files...'])
    
    // 1. Unit Tests
    setPhase('unit')
    setLogs(prev => [...prev, '[RUN] executing unit suite (bricks)...'])
    await new Promise(resolve => setTimeout(resolve, 1200))
    setLogs(prev => [...prev, '[PASS] all units verified. coverage: 94%.'])

    // 2. Integration
    setPhase('integ')
    setLogs(prev => [...prev, '[RUN] executing integration suite (mortar)...'])
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLogs(prev => [...prev, '[PASS] api handshakes verified. handshake: 200 OK.'])

    // 3. E2E
    setPhase('e2e')
    setLogs(prev => [...prev, '[RUN] booting headless browser for E2E...'])
    await new Promise(resolve => setTimeout(resolve, 1200))
    setLogs(prev => [...prev, '[PASS] user flows verified. zero regressions found.'])

    setPhase('done')
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setPhase('idle')
    setLogs([])
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground uppercase tracking-tighter text-primary">
            <ShieldCheck className="h-4 w-4" />
            Quality Gate Array
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Scanner: CYPRESS_ISOLATED_v8</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Execute Suite
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-2xl flex flex-col items-center justify-center p-8 overflow-hidden">
        <div className="grid grid-cols-3 gap-8 w-full max-w-lg z-10">
          {[
            { id: 'unit', name: 'Units', icon: Box },
            { id: 'integ', name: 'Integration', icon: Activity },
            { id: 'e2e', name: 'End-to-End', icon: ShieldCheck }
          ].map((s, i) => {
            const isActive = phase === s.id
            const isDone = (phase === 'integ' && i < 1) || (phase === 'e2e' && i < 2) || phase === 'done'
            const Icon = s.icon

            return (
              <div key={s.id} className="flex flex-col items-center gap-3">
                <motion.div
                  animate={isActive ? { scale: [1, 1.1, 1], borderColor: 'hsl(var(--primary))' } : {}}
                  className={cn(
                    "w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 bg-background relative shadow-xl",
                    isActive ? "border-primary bg-primary/5 shadow-glow-sm" : 
                    isDone ? "border-green-500 bg-green-500/5 shadow-[0_0_20px_rgba(34,197,94,0.1)]" :
                    "border-border opacity-30"
                  )}
                >
                  <Icon className={cn("h-8 w-8 transition-colors duration-500", 
                    isActive ? "text-primary animate-pulse" : 
                    isDone ? "text-green-500" : 
                    "text-muted-foreground/30"
                  )} />
                  {isDone && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-2 -right-2">
                      <CheckCircle2 className="h-6 w-6 text-green-500 bg-background rounded-full fill-background" />
                    </motion.div>
                  )}
                </motion.div>
                <span className={cn("text-[9px] font-black mono uppercase tracking-widest text-center",
                  isActive ? "text-primary" : isDone ? "text-green-500" : "text-muted-foreground"
                )}>
                  {s.name}
                </span>
              </div>
            )
          })}
        </div>

        {/* Progress Line */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-24 h-[1px] bg-border/30" />
      </div>

      {/* Terminal Output */}
      <div className="rounded-xl terminal-window p-4 font-mono text-[10px] leading-relaxed shadow-lg h-36 flex flex-col">
        <div className="flex items-center justify-between mb-2 border-b border-border/50 pb-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-3 w-3 text-primary" />
            <span className="terminal-text-muted uppercase font-bold tracking-widest">Test_Output_Stream</span>
          </div>
          <span className="text-zinc-600 uppercase">ISO_9001</span>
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

function Box(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
  )
}