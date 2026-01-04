import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Box, Layers, Terminal } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function StagesVsJobsSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [floor, setFloor] = useState(0)
  const [completedRooms, setCompletedRooms] = useState<number[]>([0, 0, 0, 0, 0, 0])
  
  const floors = ['Build Stage', 'Test Stage']
  const jobs: Record<number, string[]> = {
    0: ['Install', 'Compile', 'Artifact'],
    1: ['Unit', 'Integ', 'E2E']
  }

  const runSimulation = () => {
    setIsRunning(true)
    setFloor(0)
    setCompletedRooms([0, 0, 0, 0, 0, 0])
    
    // Floor 1 - Stage: Build
    jobs[0].forEach((_, idx) => {
      setTimeout(() => {
        setCompletedRooms(prev => {
          const newRooms = [...prev]
          newRooms[idx] = 1
          return newRooms
        })
      }, (idx + 1) * 600)
    })
    
    setTimeout(() => setFloor(1), 2200)
    
    // Floor 2 - Stage: Test
    jobs[1].forEach((_, idx) => {
      setTimeout(() => {
        setCompletedRooms(prev => {
          const newRooms = [...prev]
          newRooms[3 + idx] = 1
          return newRooms
        })
      }, 2500 + idx * 600)
    })
    
    setTimeout(() => setIsRunning(false), 5000)
  }

  const reset = () => {
    setIsRunning(false)
    setFloor(0)
    setCompletedRooms([0, 0, 0, 0, 0, 0])
  }

  return (
    <div className="simulation-container rounded-xl p-4 md:p-6 space-y-6 relative overflow-visible h-full flex flex-col">
      <div className="flex items-center justify-between relative z-10 shrink-0">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            Parallel Execution
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-tighter">Architecture: STAGE_JOB_DAG</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8 rounded-md">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 rounded-md shadow-glow-sm">
            <Play className="h-3 w-3 mr-2 fill-current" />
            Launch
          </Button>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10 p-1">
          {floors.map((floorName, floorIdx) => (
            <motion.div
              key={floorName}
              animate={{
                opacity: floor >= floorIdx ? 1 : 0.4,
                scale: floor === floorIdx ? 1 : 0.98
              }}
              className={cn(
                "rounded-xl border-2 p-4 space-y-4 bg-card/80 backdrop-blur-sm transition-all duration-500",
                floor > floorIdx ? "border-green-500/50 bg-green-500/5 shadow-sm" :
                floor === floorIdx ? "border-primary bg-primary/5 shadow-glow-sm" :
                "border-border bg-muted/40"
              )}
            >
              <div className="flex items-center justify-between border-b border-border/50 pb-2">
                <div className="flex items-center gap-2">
                  <Layers className={cn("h-4 w-4", floor === floorIdx ? "text-primary" : "text-muted-foreground/60")} />
                  <span className="font-bold text-[10px] uppercase tracking-wider mono text-muted-foreground">{floorName}</span>
                </div>
                {floor > floorIdx && <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
              </div>

              <div className="space-y-2">
                {jobs[floorIdx].map((job: string, roomIdx: number) => {
                  const roomNum = floorIdx * 3 + roomIdx
                  const isCompleted = completedRooms[roomNum] === 1
                  const isCurrent = floor === floorIdx && isRunning && !isCompleted
                  
                  return (
                    <motion.div
                      key={roomNum}
                      className={cn(
                        "flex items-center gap-3 p-2 rounded border transition-all duration-300",
                        isCompleted ? "bg-green-500/10 border-green-500/40 text-green-500" :
                        isCurrent ? "bg-primary/10 border-primary text-primary animate-pulse" :
                        "bg-muted/30 border-border/50 text-muted-foreground/40"
                      )}
                    >
                      <Box className="h-3 w-3 flex-shrink-0" />
                      <span className="text-[10px] font-bold mono uppercase">{job}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="terminal-window p-4 font-mono text-[10px] leading-relaxed shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <Terminal className="h-3 w-3 text-primary" />
          <span className="text-muted-foreground uppercase">DAG Orchestrator</span>
        </div>
        <div className="space-y-1">
          <p className={cn(isRunning ? "text-primary" : "text-muted-foreground")}>
            [SCHEDULER] resolving dependencies for {floors[floor]}...
          </p>
          <p className={cn(isRunning ? "text-foreground" : "text-muted-foreground")}>
            [RUNNER] allocated 3 ephemeral nodes for parallel execution.
          </p>
        </div>
      </div>
    </div>
  )
}