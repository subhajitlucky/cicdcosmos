import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, UserCheck, ThumbsUp, Lock, Unlock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function ManualApprovalSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [isWaiting, setIsWaiting] = useState(false)
  const [isApproved, setIsApproved] = useState(false)

  const runSimulation = () => {
    setIsRunning(true)
    setIsWaiting(true)
    setIsApproved(false)
  }

  const handleApprove = () => {
    setIsWaiting(false)
    setIsApproved(true)
    setTimeout(() => setIsRunning(false), 2000)
  }

  const reset = () => {
    setIsRunning(false)
    setIsWaiting(false)
    setIsApproved(false)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <UserCheck className="h-4 w-4 text-primary" />
            Human Verification
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Type: MANUAL_GATE_RESTRICTED</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning && isWaiting} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Begin Release
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-lg flex flex-col items-center justify-center p-8 bg-grid overflow-hidden">
        <motion.div
          animate={isWaiting ? { scale: [1, 1.05, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className={cn(
            "w-24 h-24 rounded-3xl border-4 flex flex-col items-center justify-center gap-3 bg-card transition-all duration-500 relative z-10 shadow-2xl",
            isWaiting ? "border-yellow-500 bg-yellow-500/5 shadow-[0_0_40px_rgba(234,179,8,0.2)]" :
            isApproved ? "border-green-500 bg-green-500/5 shadow-[0_0_40px_rgba(34,197,94,0.2)]" :
            "border-border"
          )}
        >
          {isApproved ? <Unlock className="h-10 w-10 text-green-500" /> : <Lock className={cn("h-10 w-10", isWaiting ? "text-yellow-500" : "text-muted-foreground/20")} />}
          <span className={cn("text-[9px] font-black mono uppercase tracking-widest", isWaiting ? "text-yellow-500" : isApproved ? "text-green-500" : "text-muted-foreground")}>
            {isWaiting ? 'PENDING' : isApproved ? 'RELEASED' : 'LOCKED'}
          </span>
        </motion.div>

        <AnimatePresence>
          {isWaiting && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="absolute bottom-4 flex flex-col items-center gap-3"
            >
              <p className="text-[10px] mono text-foreground font-bold">AWAITING_ADMIN_SIGNATURE</p>
              <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700 text-white font-black text-[10px] tracking-widest h-8 px-6 shadow-glow">
                <ThumbsUp className="h-3 w-3 mr-2" /> APPROVE_PRODUCTION_SYNC
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} entering manual approval gate for stage: DEPLOY_PRODUCTION</p>
          {isWaiting && <p className="text-yellow-500 animate-pulse font-bold">[WAIT] pipeline paused. notify engineer@cosmos.io</p>}
          {isApproved && <p className="text-green-500 font-bold">[AUTH] signature verified by admin. resume orchestration.</p>}
        </div>
      </div>
    </div>
  )
}
