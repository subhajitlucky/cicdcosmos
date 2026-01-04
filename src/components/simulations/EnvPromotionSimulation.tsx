import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Box, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function EnvPromotionSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [envIndex, setEnvIndex] = useState(0)

  const envs = ['Development', 'Staging', 'Production']

  const runSimulation = async () => {
    setIsRunning(true)
    setEnvIndex(0)
    for (let i = 1; i <= 2; i++) {
      await new Promise(resolve => setTimeout(() => resolve(true), 1500))
      setEnvIndex(i)
    }
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setEnvIndex(0)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <ArrowUpRight className="h-4 w-4 text-primary" />
            Environment Promotion
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Logic: ARTIFACT_STAIRCASE_V2</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Promote
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-lg flex items-end justify-between px-12 pb-8 bg-grid overflow-hidden">
        {envs.map((env, i) => (
          <div key={env} className="flex flex-col items-center gap-4 relative">
            <motion.div
              animate={{ 
                height: 40 + i * 40,
                borderColor: envIndex === i ? 'hsl(var(--primary))' : 'hsl(var(--border))'
              }}
              className={cn(
                "w-24 border-2 rounded-t-xl bg-card flex flex-col items-center justify-end pb-4 transition-all duration-500",
                envIndex === i ? "bg-primary/5 shadow-glow-sm" : "bg-muted/10"
              )}
            >
              {envIndex === i && (
                <motion.div
                  layoutId="artifact-box"
                  className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-glow mb-4"
                >
                  <Box className="h-5 w-5 text-white" />
                </motion.div>
              )}
              <span className="text-[9px] font-black uppercase tracking-widest mono text-muted-foreground">{env}</span>
            </motion.div>
          </div>
        ))}
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className={cn(envIndex >= 0 ? "text-primary" : "opacity-30")}>{'>'} environment DEV: stable. emitting manifest...</p>
          <p className={cn(envIndex >= 1 ? "text-primary" : "opacity-30")}>{'>'} promoting build_882 to STAGING... [OK]</p>
          <p className={cn(envIndex >= 2 ? "text-green-500 font-bold" : "opacity-30")}>{'>'} environment PROD: release synchronized. propagation complete.</p>
        </div>
      </div>
    </div>
  )
}
