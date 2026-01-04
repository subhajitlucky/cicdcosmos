import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, AlertTriangle, RotateCcw as RotateBack } from 'lucide-react'
import { motion } from 'framer-motion'

export function RollbackSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'deploy' | 'error' | 'rollback'>('idle')

  const runSimulation = () => {
    setIsRunning(true)
    setPhase('deploy')
    
    setTimeout(() => setPhase('error'), 2000)
    setTimeout(() => setPhase('rollback'), 3500)
    setTimeout(() => setIsRunning(false), 4500)
  }

  const reset = () => {
    setIsRunning(false)
    setPhase('idle')
  }

  return (
    <div className="simulation-stage rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg">Rollback Demo</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning}>
            <Play className="h-4 w-4 mr-2" />
            Run
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-xl border-2 overflow-hidden">
        {/* Production */}
        <div className="absolute top-4 left-4">
          <div className={`rounded-xl p-4 transition-all ${
            phase === 'idle' ? 'bg-muted/50 border-2 border-muted' :
            phase === 'deploy' ? 'bg-blue-500/20 border-2 border-blue-500 animate-pulse' :
            phase === 'error' ? 'bg-red-500/20 border-2 border-red-500' :
            'bg-green-500/20 border-2 border-green-500 shadow-glow'
          }`}>
            <div className="text-xs font-bold mb-2">Production</div>
            <div className="text-2xl font-bold">
              {phase === 'idle' ? 'v1.0' :
               phase === 'deploy' ? 'Deploying v2.0...' :
               phase === 'error' ? 'v2.0 (Broken!)' : 'v1.0'}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {phase === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-32 left-1/2 -translate-x-1/2"
          >
            <div className="bg-red-500 text-white px-4 py-2 rounded-xl flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              <span className="font-bold text-sm">Deployment Failed!</span>
            </div>
          </motion.div>
        )}

        {/* Rollback Arrow */}
        {phase === 'rollback' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-24 right-1/4"
          >
            <div className="flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-xl shadow-lg">
              <RotateBack className="h-4 w-4 animate-spin" />
              <span className="font-bold text-sm">Rolling Back</span>
            </div>
          </motion.div>
        )}

        {/* Previous Version */}
        {phase !== 'idle' && phase !== 'deploy' && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-4 right-4"
          >
            <div className="rounded-xl p-4 bg-green-500/20 border-2 border-green-500">
              <div className="text-xs font-bold mb-2">Previous</div>
              <div className="text-2xl font-bold text-green-500">v1.0 ✓</div>
            </div>
          </motion.div>
        )}

        {/* Success Message */}
        {phase === 'rollback' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-green-500/10 flex items-center justify-center"
          >
            <div className="text-green-500 font-bold text-2xl">Rollback Complete!</div>
          </motion.div>
        )}
      </div>

      <div className="text-xs text-muted-foreground space-y-1">
        <p>1. New deployment detected errors</p>
        <p>2. System automatically reverts to last working version</p>
        <p>3. Service restored quickly with minimal downtime</p>
      </div>
    </div>
  )
}
