import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, ShieldAlert, XCircle, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function TestFailuresSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [status, setStatus] = useState<'idle' | 'running' | 'failed'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setStatus('running')
    
    setTimeout(() => {
      setStatus('failed')
      setIsRunning(false)
    }, 2000)
  }

  const reset = () => {
    setIsRunning(false)
    setStatus('idle')
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <ShieldAlert className="h-4 w-4 text-red-500" />
            Quality Gate Failure
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Policy: FAIL_ON_ERROR_STRICT</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/20">
            <Play className="h-3 w-3 mr-2" />
            Trigger Test
          </Button>
        </div>
      </div>

      <div className="relative h-48 simulation-stage rounded-lg flex items-center justify-center p-8 bg-grid">
        <div className="relative w-full max-w-sm flex items-center justify-between gap-4">
          
          <div className="flex-1 h-1 bg-border relative rounded-full overflow-hidden">
            {status === 'running' && (
              <motion.div 
                initial={{ left: '-20%' }}
                animate={{ left: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 w-24 bg-primary shadow-glow"
              />
            )}
            {status === 'failed' && (
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '60%' }}
                className="absolute inset-0 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]"
              />
            )}
          </div>

          <motion.div
            animate={status === 'failed' ? { 
              scale: [1, 1.2, 1],
              borderColor: 'rgb(239, 68, 68)'
            } : {}}
            className={cn(
              "w-20 h-20 rounded-2xl border-4 flex items-center justify-center bg-card z-10 transition-all duration-500",
              status === 'failed' ? "border-red-500 bg-red-500/10 shadow-[0_0_30px_rgba(239,68,68,0.3)]" : "border-border"
            )}
          >
            {status === 'failed' ? (
              <XCircle className="h-10 w-10 text-red-500" />
            ) : status === 'running' ? (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
                <ShieldAlert className="h-10 w-10 text-primary" />
              </motion.div>
            ) : (
              <ShieldAlert className="h-10 w-10 text-muted-foreground/20" />
            )}
          </motion.div>

          <div className="flex-1 h-1 bg-border rounded-full" />
        </div>

        {status === 'failed' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-500 text-[10px] font-black uppercase tracking-widest"
          >
            <AlertTriangle className="h-3 w-3" />
            Pipeline_Blocked: Exit_Code_1
          </motion.div>
        )}
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed border border-red-500/20">
        <div className="space-y-1">
          <p className="text-foreground">{'>'} runner: executing test suite "Industrial_Core"...</p>
          <p className={cn(status === 'failed' ? "text-red-400 font-bold" : "text-muted-foreground")}>
            [FAIL] Assertion Error: expected 200, received 500 at Endpoint.Verify(auth)
          </p>
          <p className={cn(status === 'failed' ? "text-red-500 font-black underline" : "text-muted-foreground")}>
            FATAL: quality gate rejected build. Aborting deployment sequence.
          </p>
        </div>
      </div>
    </div>
  )
}
