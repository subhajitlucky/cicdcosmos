import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Truck, MapPin, Package, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function DeployPipelinesSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [position, setPosition] = useState(0)

  const runSimulation = async () => {
    setIsRunning(true)
    setPosition(0)
    await new Promise(resolve => setTimeout(() => resolve(true), 1000))
    setPosition(50)
    await new Promise(resolve => setTimeout(() => resolve(true), 1500))
    setPosition(100)
    setTimeout(() => setIsRunning(false), 500)
  }

  const reset = () => {
    setIsRunning(false)
    setPosition(0)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Truck className="h-4 w-4 text-primary" />
            Delivery Pipeline
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Type: ATOMIC_PROPAGATION</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Dispatch
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center px-12 bg-grid overflow-hidden">
        {/* Source */}
        <div className="flex flex-col items-center gap-2 relative z-10">
          <div className="w-12 h-12 rounded-xl border-2 border-border bg-card flex items-center justify-center">
            <Package className="h-6 w-6 text-muted-foreground/30" />
          </div>
          <span className="text-[8px] font-black mono text-muted-foreground uppercase">Artifact</span>
        </div>

        {/* Path */}
        <div className="flex-1 h-[2px] bg-border mx-4 relative">
          <motion.div
            animate={{ left: `${position}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
          >
            <div className={cn(
              "w-12 h-10 rounded-lg border-2 border-primary bg-card flex items-center justify-center shadow-glow transition-all",
              position === 100 ? "border-green-500 bg-green-500/10 shadow-[0_0_15px_rgba(34,197,94,0.4)]" : ""
            )}>
              <Truck className={cn("h-6 w-6 text-primary", position === 100 ? "text-green-500" : "animate-bounce")} />
            </div>
          </motion.div>
        </div>

        {/* Target */}
        <div className="flex flex-col items-center gap-2 relative z-10">
          <div className={cn(
            "w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-500",
            position === 100 ? "border-green-500 bg-green-500/10" : "border-border bg-card"
          )}>
            {position === 100 ? (
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            ) : (
              <MapPin className="h-6 w-6 text-muted-foreground/30" />
            )}
          </div>
          <span className="text-[8px] font-black mono text-muted-foreground uppercase">Production</span>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} initializing deployment truck: release_882</p>
          <p className={cn(position > 0 ? "text-primary" : "opacity-30")}>[LOG] shifting traffic bits to target: US-EAST-1...</p>
          <p className={cn(position === 100 ? "text-green-500 font-bold" : "opacity-30")}>[DONE] production environment convergence successful.</p>
        </div>
      </div>
    </div>
  )
}
