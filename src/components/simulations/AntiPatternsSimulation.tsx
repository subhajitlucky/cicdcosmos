import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, ShieldAlert, HelpCircle, Box } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function AntiPatternsSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [warnings, setWarnings] = useState<number>(0)

  const items = [
    { title: 'Hardcoded Secrets', desc: 'Sensitive keys stored directly in YAML config.' },
    { title: 'Manual Steps', desc: 'Human intervention required for basic builds.' },
    { title: 'Long-Lived Branches', desc: 'Merging happens only every 3 weeks.' },
    { title: 'Unreliable Tests', desc: 'Ignoring flaky tests instead of fixing them.' }
  ]

  const runSimulation = async () => {
    setIsRunning(true)
    setWarnings(0)
    for (let i = 0; i < items.length; i++) {
      await new Promise(resolve => setTimeout(() => resolve(true), 800))
      setWarnings(prev => prev + 1)
    }
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setWarnings(0)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <HelpCircle className="h-4 w-4 text-orange-500" />
            Anti-Pattern Scan
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Scanner: DEVOPS_AUDIT_STRICT</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 bg-orange-600 hover:bg-orange-700 text-white shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Audit Pipeline
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-lg grid grid-cols-2 gap-4 p-6 bg-grid overflow-hidden">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={warnings > i ? { opacity: 1, scale: 1 } : { opacity: 0.2 }}
            className={cn(
              "p-4 rounded-xl border flex items-start gap-3 transition-all duration-500 bg-card",
              warnings > i ? "border-orange-500 bg-orange-500/5 shadow-glow-sm" : "border-border"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
              warnings > i ? "bg-orange-500/20 text-orange-500 animate-pulse" : "bg-muted text-muted-foreground/20"
            )}>
              {warnings > i ? <ShieldAlert className="h-5 w-5" /> : <Box className="h-5 w-5" />}
            </div>
            <div className="min-w-0">
              <h4 className="text-[10px] font-black mono uppercase truncate">{item.title}</h4>
              <p className="text-[9px] text-muted-foreground leading-tight mt-1">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed border border-orange-500/20">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} auditing repository: org/monolith-app...</p>
          {warnings > 0 && <p className="text-orange-400 font-bold">[WARN] identified suboptimal configuration in Phase_01</p>}
          {warnings === items.length && <p className="text-red-500 font-black underline">[FATAL] pipeline fragility score: 8.4/10. Refactor required.</p>}
        </div>
      </div>
    </div>
  )
}
