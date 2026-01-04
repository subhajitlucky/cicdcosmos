import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Server, Cpu, Activity, Box, Terminal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

interface RunnerNode {
  id: number
  status: 'idle' | 'spinning-up' | 'active' | 'tearing-down'
  currentJob: number | null
  load: number
}

export function RunnersSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [runners, setRunners] = useState<RunnerNode[]>([
    { id: 1, status: 'idle', currentJob: null, load: 0 },
    { id: 2, status: 'idle', currentJob: null, load: 0 },
    { id: 3, status: 'idle', currentJob: null, load: 0 }
  ])
  const [queue, setQueue] = useState<number[]>([101, 102, 103, 104, 105])
  const [logs, setLogs] = useState<string[]>(['[CORE] initialized orchestrator...'])

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString([], { hour12: false, second: '2-digit' })}] ${msg}`, ...prev].slice(0, 5))
  }

  const runSimulation = () => {
    if (isRunning) return
    setIsRunning(true)
    addLog('[PLAN] starting job allocation sequence...')
    
    const currentQueue = [101, 102, 103, 104, 105]
    
    const executeJob = async (runnerId: number) => {
      if (currentQueue.length === 0) return

      const jobId = currentQueue.shift()!
      setQueue([...currentQueue])

      // 1. Spin up
      setRunners(prev => prev.map(r => r.id === runnerId ? { ...r, status: 'spinning-up', load: 10 } : r))
      addLog(`[SPIN] provisioning ephemeral node for JOB_${jobId}...`)
      await new Promise(resolve => setTimeout(resolve, 800))

      // 2. Active
      setRunners(prev => prev.map(r => r.id === runnerId ? { ...r, status: 'active', currentJob: jobId, load: 85 } : r))
      addLog(`[EXEC] job ${jobId} allocated to runner ${runnerId}.`)
      await new Promise(resolve => setTimeout(resolve, 2500))

      // 3. Tear down
      setRunners(prev => prev.map(r => r.id === runnerId ? { ...r, status: 'tearing-down', currentJob: null, load: 15 } : r))
      addLog(`[DONE] job ${jobId} complete. deprovisioning runner ${runnerId}...`)
      await new Promise(resolve => setTimeout(resolve, 800))

      // 4. Idle
      setRunners(prev => prev.map(r => r.id === runnerId ? { ...r, status: 'idle', load: 0 } : r))
      
      // If queue remains, take next
      if (currentQueue.length > 0) {
        executeJob(runnerId)
      } else {
        // Delay a bit to ensure last state update is reflected
        setTimeout(() => {
          setRunners(latestRunners => {
            const allIdle = latestRunners.every(r => r.status === 'idle')
            if (allIdle) setIsRunning(false)
            return latestRunners
          })
        }, 100)
      }
    }

    // Allocate first 3 jobs
    executeJob(1)
    setTimeout(() => executeJob(2), 400)
    setTimeout(() => executeJob(3), 1200)
  }

  const reset = () => {
    setIsRunning(false)
    setRunners([
      { id: 1, status: 'idle', currentJob: null, load: 0 },
      { id: 2, status: 'idle', currentJob: null, load: 0 },
      { id: 3, status: 'idle', currentJob: null, load: 0 }
    ])
    setQueue([101, 102, 103, 104, 105])
    setLogs(['[CORE] orchestrator reset.'])
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-8 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <Cpu className="h-4 w-4 text-primary" />
            Ephemeral Compute Grid
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Type: AUTO_SCALING_DOCKER_POOL</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8 rounded-md">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 rounded-md shadow-lg shadow-primary/20">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Provision Pool
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 relative z-10">
        {/* Runners Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {runners.map((runner) => (
            <div 
              key={runner.id}
              className={cn(
                "relative h-48 rounded-xl border-2 transition-all duration-500 bg-card/50 flex flex-col p-4 overflow-hidden",
                runner.status === 'active' ? "border-primary bg-primary/5 shadow-glow-sm" : 
                runner.status === 'spinning-up' || runner.status === 'tearing-down' ? "border-yellow-500/50 animate-pulse" :
                "border-border"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[9px] font-black mono text-muted-foreground uppercase tracking-tighter">NODE_0{runner.id}</span>
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  runner.status === 'active' ? "bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" : 
                  runner.status === 'idle' ? "bg-zinc-800" : "bg-yellow-500"
                )} />
              </div>

              <div className="flex-1 flex flex-col items-center justify-center gap-2">
                <AnimatePresence mode="wait">
                  {runner.status === 'idle' ? (
                    <Server key="idle" className="h-8 w-8 text-foreground/20" />
                  ) : (
                    <motion.div
                      key="active"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                    >
                      <Cpu className={cn(
                        "h-10 w-10",
                        runner.status === 'active' ? "text-primary" : "text-yellow-500"
                      )} />
                    </motion.div>
                  )}
                </AnimatePresence>
                <span className="text-[10px] font-bold mono text-foreground">
                  {runner.status.toUpperCase().replace('-', ' ')}
                </span>
              </div>

              {/* Metrics */}
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-[8px] mono uppercase text-muted-foreground">
                  <span>Resource Load</span>
                  <span>{runner.load}%</span>
                </div>
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <motion.div 
                    className={cn("h-full", runner.load > 80 ? "bg-primary" : "bg-yellow-500")}
                    animate={{ width: `${runner.load}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Queue & Logs */}
        <div className="space-y-4">
          <div className="bg-card/50 rounded-xl border border-border p-4 h-[11.5rem] flex flex-col">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
              <Activity className="h-3 w-3" />
              Job Queue
            </h4>
            <div className="flex-1 space-y-2 overflow-y-auto pr-1 custom-scrollbar">
              <AnimatePresence>
                {queue.map((job) => (
                  <motion.div
                    key={job}
                    layout
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="flex items-center gap-3 p-2 rounded-lg bg-secondary/50 border border-border/50"
                  >
                    <Box className="h-3 w-3 text-primary" />
                    <span className="text-[10px] font-bold mono">JOB_{job}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              {queue.length === 0 && !isRunning && (
                <div className="h-full flex items-center justify-center text-[10px] mono text-muted-foreground italic">
                  Queue Empty
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Orchestrator Logs */}
      <div className="rounded-lg terminal-window p-4 text-[10px] leading-relaxed shadow-2xl relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
          <Terminal className="h-3 w-3 text-primary" />
          <span className="terminal-text-muted uppercase tracking-tighter font-bold">Orchestration_Events</span>
        </div>
        <div className="space-y-1 h-20 overflow-hidden">
          {logs.map((log, i) => (
            <div key={i} className={cn(
              "transition-all duration-300",
              i === 0 ? "text-primary" : "terminal-text-muted opacity-50"
            )}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}