import { useState } from 'react'
import { Button } from '../ui/Button'
import { Zap, User, ToggleLeft, ToggleRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function FeatureFlagsSimulation() {
  const [flagEnabled, setFlagEnabled] = useState(false)

  const toggleFlag = () => {
    setFlagEnabled(!flagEnabled)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <ToggleRight className="h-4 w-4 text-primary" />
            Feature Flag Logic
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Provider: REMOTE_CONFIG_v4</p>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={toggleFlag} 
            className={cn(
              "h-9 px-6 font-bold transition-all shadow-glow-sm",
              flagEnabled ? "bg-green-600 hover:bg-green-700" : "bg-primary"
            )}
          >
            {flagEnabled ? <ToggleRight className="h-4 w-4 mr-2" /> : <ToggleLeft className="h-4 w-4 mr-2" />}
            {flagEnabled ? 'ENABLED' : 'DISABLED'}
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-lg flex flex-col items-center justify-center p-8 bg-grid overflow-hidden">
        <div className="w-full max-w-sm p-6 rounded-2xl border-2 border-border bg-card relative overflow-hidden transition-all duration-500">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center border-2 transition-all duration-500",
                flagEnabled ? "border-primary bg-primary/10" : "border-border bg-muted/20"
              )}>
                <Zap className={cn("h-5 w-5", flagEnabled ? "text-primary animate-pulse" : "text-muted-foreground/20")} />
              </div>
              <span className="text-[10px] font-black mono uppercase tracking-widest text-muted-foreground">New_Dark_UI_Feature</span>
            </div>
            <div className={cn(
              "px-2 py-0.5 rounded-full text-[8px] font-bold mono uppercase",
              flagEnabled ? "bg-green-500/20 text-green-500" : "bg-zinc-800 text-muted-foreground"
            )}>
              {flagEnabled ? 'Active' : 'Locked'}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={flagEnabled ? { scale: [1, 1.1, 1], opacity: 1 } : { opacity: 0.3 }}
                className={cn(
                  "h-8 rounded border flex items-center justify-center transition-all",
                  flagEnabled ? "border-primary/30 bg-primary/5" : "border-border"
                )}
              >
                <User className={cn("h-4 w-4", flagEnabled ? "text-primary" : "text-muted-foreground/20")} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} fetching remote configuration keys...</p>
          <p className={cn(flagEnabled ? "text-primary font-bold" : "text-muted-foreground")}>
            [CONFIG] key: NEW_UI_ENABLED {'->'} {flagEnabled ? 'TRUE' : 'FALSE'}
          </p>
          <p className={cn(flagEnabled ? "text-green-500 font-bold" : "text-muted-foreground")}>
            [EVAL] rendering variant: {flagEnabled ? 'DARK_MODE_EXP' : 'LEGACY_DEFAULT'}
          </p>
        </div>
      </div>
    </div>
  )
}