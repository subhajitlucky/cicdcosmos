import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Clock, RefreshCcw, CheckCircle2, Activity } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function RetriesTimeoutsSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const [status, setStatus] = useState<'idle' | 'running' | 'fail' | 'success'>('idle')

  const runSimulation = async () => {
    setIsRunning(true)
    setStatus('running')
    setRetryCount(0)
    
    // Attempt 1
    await new Promise(resolve => setTimeout(() => resolve(true), 1200))
    setRetryCount(1)
    setStatus('fail')
    
    // Retry Attempt 2
    await new Promise(resolve => setTimeout(() => resolve(true), 800))
    setStatus('running')
    await new Promise(resolve => setTimeout(() => resolve(true), 1200))
    setRetryCount(2)
    setStatus('success')
    
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setRetryCount(0)
    setStatus('idle')
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Clock className="h-4 w-4 text-primary" />
            Retry Strategy
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Policy: EXPONENTIAL_BACKOFF</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Execute Job
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex flex-col items-center justify-center p-8 bg-grid overflow-hidden">
        <div className="relative flex flex-col items-center gap-6">
          <motion.div
            animate={status === 'running' ? { rotate: 360 } : {}}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className={cn(
              "w-20 h-20 rounded-full border-4 flex items-center justify-center bg-card transition-all duration-500 relative z-10",
              status === 'success' ? "border-green-500 bg-green-500/10 shadow-[0_0_20px_rgba(34,197,94,0.3)]" :
              status === 'fail' ? "border-red-500 bg-red-500/10" :
              status === 'running' ? "border-primary shadow-glow" : "border-border"
            )}
          >
            {status === 'success' ? <CheckCircle2 className="h-10 w-10 text-green-500" /> :
             status === 'fail' ? <RefreshCcw className="h-10 w-10 text-red-500 animate-spin" /> :
             <Activity className={cn("h-10 w-10", status === 'running' ? "text-primary" : "text-muted-foreground/20")} />}
          </motion.div>

          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  retryCount >= i ? "bg-primary shadow-glow" : "bg-zinc-800"
                )} />
                <span className="text-[8px] mono font-black text-muted-foreground">ATTEMPT_{i}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} runner: executing secure_upload.sh</p>
          {retryCount >= 1 && <p className="text-red-400 font-bold">[WARN] connection reset. retry 1/3 in 2s...</p>}
          {retryCount >= 2 && <p className="text-green-500 font-bold">[SUCCESS] connection re-established. transfer complete.</p>}
        </div>
      </div>
    </div>
  )
}
