import { useState } from 'react'
import { Button } from '../ui/Button'
import { Key, Lock, Unlock, FileCode, RotateCcw, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function SecretsSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)

  const runSimulation = async () => {
    setIsRunning(true)
    setIsUnlocked(false)
    await new Promise(resolve => setTimeout(() => resolve(true), 1200))
    setIsUnlocked(true)
    setTimeout(() => setIsRunning(false), 2000)
  }

  const reset = () => {
    setIsRunning(false)
    setIsUnlocked(false)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Key className="h-4 w-4 text-primary" />
            Vault Orchestration
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Type: SECURE_ENVIRONMENT_VAR_INJECT</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Unlock className="h-3 w-3 mr-2" />
            Inject Secrets
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-lg flex items-center justify-between px-16 bg-grid overflow-hidden">
        {/* Source: Config */}
        <div className="flex flex-col items-center gap-3 relative">
          <div className="w-16 h-16 rounded-xl border-2 border-border bg-card flex items-center justify-center">
            <FileCode className="h-8 w-8 text-muted-foreground/30" />
          </div>
          <span className="text-[9px] font-black mono text-muted-foreground uppercase">Pipeline.yaml</span>
          <div className="absolute top-1/2 left-full w-32 h-[1px] bg-border ml-2" />
        </div>

        {/* Vault */}
        <div className="relative z-10">
          <motion.div
            animate={isUnlocked ? { scale: [1, 1.1, 1], borderColor: 'rgb(34, 197, 94)' } : {}}
            className={cn(
              "w-24 h-24 rounded-3xl border-4 bg-card flex flex-col items-center justify-center gap-3 transition-all duration-500 shadow-2xl",
              isUnlocked ? "border-green-500 bg-green-500/5 shadow-[0_0_40px_rgba(34,197,94,0.2)]" : "border-primary/30"
            )}
          >
            {isUnlocked ? <Unlock className="h-10 w-10 text-green-500" /> : <Lock className="h-10 w-10 text-primary animate-pulse" />}
            <span className="text-[8px] font-black mono text-muted-foreground">VAULT_CORE</span>
          </motion.div>
        </div>

        {/* Target: Runner */}
        <div className="flex flex-col items-center gap-3 relative">
          <div className="absolute top-1/2 right-full w-32 h-[1px] bg-border mr-2" />
          <div className={cn(
            "w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-500",
            isUnlocked ? "border-green-500 bg-green-500/10 shadow-glow-sm" : "border-border bg-card"
          )}>
            <Cpu className={cn("h-8 w-8", isUnlocked ? "text-green-500" : "text-muted-foreground/20")} />
          </div>
          <span className="text-[9px] font-black mono text-muted-foreground uppercase">Runner.ENV</span>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} runner: resolving variables for production_deploy...</p>
          <p className={cn(isRunning && !isUnlocked ? "text-primary animate-pulse" : "text-muted-foreground")}>
            [VAULT] verifying OIDC token... handshake successful.
          </p>
          {isUnlocked && <p className="text-green-500 font-bold">[AUTH] secrets injected: API_KEY, DB_PASSWORD, PROD_TOKEN</p>}
        </div>
      </div>
    </div>
  )
}
