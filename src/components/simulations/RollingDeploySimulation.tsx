import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Server } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function RollingDeploySimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [instances, setInstances] = useState<('stable' | 'updating' | 'new')[]>(Array(4).fill('stable'))

  const runSimulation = async () => {
    setIsRunning(true)
    const nextInstances = Array(4).fill('stable')
    setInstances([...nextInstances])
    
    for (let i = 0; i < 4; i++) {
      setInstances(prev => { const next = [...prev]; next[i] = 'updating'; return next; })
      await new Promise(resolve => setTimeout(() => resolve(true), 1200))
      setInstances(prev => { const next = [...prev]; next[i] = 'new'; return next; })
    }
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setInstances(Array(4).fill('stable'))
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Server className="h-4 w-4 text-primary" />
            Rolling Update
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Strategy: MAX_UNAVAILABLE_1</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Update Fleet
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-center p-8 bg-grid overflow-hidden">
        <div className="grid grid-cols-4 gap-6">
          {instances.map((status, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <motion.div
                animate={status === 'updating' ? { 
                  borderColor: ['hsl(var(--border))', 'hsl(var(--primary))', 'hsl(var(--border))'],
                  scale: [1, 1.05, 1]
                } : {}}
                className={cn(
                  "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-500 bg-card",
                  status === 'stable' && "border-border opacity-60",
                  status === 'updating' && "border-primary bg-primary/5 shadow-glow-sm animate-pulse",
                  status === 'new' && "border-green-500 bg-green-500/10 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                )}
              >
                <Server className={cn("h-8 w-8", 
                  status === 'new' ? "text-green-500" : 
                  status === 'updating' ? "text-primary" : 
                  "text-muted-foreground/30"
                )} />
              </motion.div>
              <span className="text-[8px] font-black mono uppercase text-muted-foreground">Pod_0{i+1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} kubectl rollout restart deployment/app</p>
          <p className={cn(instances.some(s => s !== 'stable') ? "text-primary" : "opacity-30")}>
            [FLEET] drain node sequence initialized. grace_period: 30s.
          </p>
          <p className={cn(instances.every(s => s === 'new') ? "text-green-500 font-bold" : "opacity-30")}>
            [DONE] all instances synchronized to release v1.1. Fleet healthy.
          </p>
        </div>
      </div>
    </div>
  )
}
