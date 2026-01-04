import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, CheckCircle2, ShieldCheck, Terminal, Cpu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function UnitTestsSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [tests, setRunTests] = useState<('pending' | 'running' | 'pass')[]>(Array(6).fill('pending'))
  const [logs, setLogs] = useState<string[]>([])

  const runSimulation = async () => {
    if (isRunning) return
    setIsRunning(true)
    setRunTests(Array(6).fill('pending'))
    setLogs(['[JEST] starting isolated runner v4.2...'])
    
    await new Promise(resolve => setTimeout(resolve, 600))

    for (let i = 0; i < 6; i++) {
      setRunTests(prev => {
        const next = [...prev]
        next[i] = 'running'
        return next
      })
      setLogs(prev => [...prev, `[EXEC] verifying Module_0${i+1}.spec.ts...`])
      
      await new Promise(resolve => setTimeout(resolve, 600))
      
      setRunTests(prev => {
        const next = [...prev]
        next[i] = 'pass'
        return next
      })
      setLogs(prev => [...prev, `[PASS] Module_0${i+1} verified in 12ms.`])
    }
    
    setLogs(prev => [...prev, '[DONE] all units isolated and verified.'])
    setTimeout(() => setIsRunning(false), 500)
  }

  const reset = () => {
    setIsRunning(false)
    setRunTests(Array(6).fill('pending'))
    setLogs([])
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground uppercase tracking-tighter">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Component Isolation
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Logic: PRECISION_TOLERANCE_VERIFY</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Measure Components
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-2xl flex flex-col items-center justify-center p-8 overflow-hidden">
        <div className="grid grid-cols-3 gap-8 w-full max-w-md z-10">
          {tests.map((status, i) => (
            <motion.div
              key={i}
              animate={status === 'running' ? { 
                scale: [1, 1.1, 1],
                borderColor: 'hsl(var(--primary))'
              } : status === 'pass' ? {
                borderColor: 'rgb(34, 197, 94)'
              } : {}}
              className={cn(
                "w-full h-16 rounded-xl border-2 flex items-center justify-center bg-background relative transition-all duration-500 shadow-xl",
                status === 'pass' ? "bg-green-500/5 shadow-[0_0_20px_rgba(34,197,94,0.1)]" : 
                status === 'running' ? "bg-primary/5 shadow-glow-sm animate-pulse" :
                "border-border opacity-30"
              )}
            >
              <Cpu className={cn("h-6 w-6 transition-colors duration-500", 
                status === 'pass' ? "text-green-500" : 
                status === 'running' ? "text-primary" : 
                "text-muted-foreground/30"
              )} />
              
              <AnimatePresence>
                {status === 'pass' && (
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    className="absolute -top-2 -right-2 bg-green-500 rounded-full p-0.5 shadow-lg border-2 border-background"
                  >
                    <CheckCircle2 className="h-3 w-3 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
              <span className="absolute -bottom-5 text-[8px] mono text-muted-foreground uppercase font-black tracking-tighter">Unit_0{i+1}</span>
            </motion.div>
          ))}
        </div>

        {/* Technical Deco */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <div className="w-full h-full border-2 border-dashed border-primary rounded-full scale-150" />
        </div>
      </div>

      {/* Terminal Output */}
      <div className="rounded-xl terminal-window p-4 font-mono text-[10px] leading-relaxed shadow-lg h-36 flex flex-col">
        <div className="flex items-center justify-between mb-2 border-b border-border/50 pb-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-3 w-3 text-primary" />
            <span className="terminal-text-muted uppercase font-bold tracking-widest">Isolated_Execution_Stream</span>
          </div>
          <span className="text-zinc-600">JEST_v29</span>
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