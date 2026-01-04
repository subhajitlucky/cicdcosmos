import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Server, Activity, ArrowRightLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function BlueGreenDeploymentSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [blueTraffic, setBlueTraffic] = useState(100)
  const [greenTraffic, setGreenTraffic] = useState(0)
  const [status, setStatus] = useState<'idle' | 'switching' | 'done'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setStatus('switching')
    
    let progress = 0
    const interval = setInterval(() => {
      progress += 2
      setBlueTraffic(100 - progress)
      setGreenTraffic(progress)
      
      if (progress >= 100) {
        clearInterval(interval)
        setStatus('done')
        setTimeout(() => setIsRunning(false), 1000)
      }
    }, 50)
  }

  const reset = () => {
    setIsRunning(false)
    setStatus('idle')
    setBlueTraffic(100)
    setGreenTraffic(0)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <ArrowRightLeft className="h-4 w-4 text-primary" />
            Immutable Swap
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1">STRATEGY: BLUE_GREEN_CANARY_0</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8 rounded-md">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 rounded-md shadow-lg shadow-primary/20">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Switch Traffic
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-lg flex items-center justify-between px-10 overflow-hidden">
        {/* Blue Environment */}
        <div className="z-10 flex flex-col items-center gap-3 w-32">
          <div className={cn(
            "w-full rounded-xl border-2 p-3 transition-all duration-500",
            status === 'done' ? "border-border bg-muted/20 opacity-40" : "border-blue-500/50 bg-blue-500/10 shadow-glow-sm"
          )}>
            <div className="flex items-center justify-between mb-2">
              <Server className={cn("h-4 w-4", status === 'done' ? "text-muted-foreground/60" : "text-blue-400")} />
              <span className={cn("text-[9px] font-bold mono", status === 'done' ? "text-muted-foreground/60" : "text-blue-400")}>V1.0</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] mono uppercase text-muted-foreground/80">
                <span>Traffic</span>
                <span>{blueTraffic}%</span>
              </div>
              <div className="h-1 bg-blue-500/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-500"
                  animate={{ width: `${blueTraffic}%` }}
                />
              </div>
            </div>
          </div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">Env.Blue</span>
        </div>

        {/* Load Balancer */}
        <div className="z-10 flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full border-2 border-primary/50 flex items-center justify-center bg-card/90">
            <Activity className={cn("h-5 w-5 text-primary", isRunning && "animate-pulse")} />
          </div>
          <span className="text-[8px] font-bold mono text-muted-foreground uppercase tracking-tighter">Ingress</span>
        </div>

        {/* Green Environment */}
        <div className="z-10 flex flex-col items-center gap-3 w-32">
          <div className={cn(
            "w-full rounded-xl border-2 p-3 transition-all duration-500",
            status === 'switching' ? "border-green-500 bg-green-500/10 animate-ref-pulse" :
            status === 'done' ? "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.2)]" :
            "border-border bg-muted/20 opacity-40"
          )}>
            <div className="flex items-center justify-between mb-2">
              <Server className={cn("h-4 w-4", status !== 'idle' ? "text-green-400" : "text-muted-foreground/60")} />
              <span className={cn("text-[9px] font-bold mono", status !== 'idle' ? "text-green-400" : "text-muted-foreground/60")}>V1.1</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[8px] mono uppercase text-muted-foreground/80">
                <span>Traffic</span>
                <span>{greenTraffic}%</span>
              </div>
              <div className="h-1 bg-green-500/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-500"
                  animate={{ width: `${greenTraffic}%` }}
                />
              </div>
            </div>
          </div>
          <span className="text-[9px] font-bold tracking-widest mono uppercase text-muted-foreground">Env.Green</span>
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1">
          <p className={cn(status === 'switching' ? "text-primary" : "text-muted-foreground text-muted-foreground")}>
            [INGRESS] updating routing tables for weighted target group...
          </p>
          <p className={cn(status === 'switching' ? "text-blue-400" : "text-muted-foreground text-muted-foreground")}>
            [TRAFFIC] shifting LOAD: Blue({blueTraffic}%) {'->'} Green({greenTraffic}%)
          </p>
          <p className={cn(status === 'done' ? "text-green-500 font-bold" : "text-muted-foreground text-muted-foreground")}>
            [SYSTEM] V1.1 established as ACTIVE. Terminating V1.0 idle pool.
          </p>
        </div>
      </div>
    </div>
  )
}
