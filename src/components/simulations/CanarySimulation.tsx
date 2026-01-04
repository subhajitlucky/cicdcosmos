import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, User, Globe } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function CanarySimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [percentage, setPercentage] = useState(0)

  const runSimulation = async () => {
    setIsRunning(true)
    const steps = [5, 25, 50, 100]
    for (const step of steps) {
      setPercentage(step)
      await new Promise(resolve => setTimeout(() => resolve(true), 1200))
    }
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setPercentage(0)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Globe className="h-4 w-4 text-primary" />
            Canary Release
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Protocol: PROGRESSIVE_TRAFFIC_SPLIT</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Shift Traffic
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-lg flex flex-col items-center justify-center p-8 bg-grid overflow-hidden">
        <div className="w-full max-w-md space-y-8">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <span className="text-[10px] font-black mono text-muted-foreground uppercase">Stable (V1.0)</span>
              <div className="flex gap-1">
                {[...Array(8)].map((_, i) => (
                  <User key={i} className={cn("h-4 w-4 transition-colors duration-500", i < (8 - (percentage / 12.5)) ? "text-primary" : "text-muted-foreground/20")} />
                ))}
              </div>
            </div>
            <div className="text-right space-y-2">
              <span className="text-[10px] font-black mono text-green-500 uppercase">Canary (V1.1)</span>
              <div className="flex gap-1 justify-end">
                {[...Array(8)].map((_, i) => (
                  <User key={i} className={cn("h-4 w-4 transition-colors duration-500", i < (percentage / 12.5) ? "text-green-500" : "text-muted-foreground/20")} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-[10px] mono font-bold">
              <span className="text-primary">{100 - percentage}%</span>
              <span className="text-green-500">{percentage}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden flex">
              <motion.div 
                className="h-full bg-primary"
                animate={{ width: `${100 - percentage}%` }}
              />
              <motion.div 
                className="h-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                animate={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} initiating canary analysis. health threshold: 99.9%</p>
          <p className={cn(percentage > 0 ? "text-primary font-bold" : "opacity-30")}>
            [TRAFFIC] shifting weighted target group to {percentage}% ...
          </p>
          {percentage === 100 && <p className="text-green-500 font-bold">[DONE] canary passed metrics validation. Full rollout complete.</p>}
        </div>
      </div>
    </div>
  )
}
