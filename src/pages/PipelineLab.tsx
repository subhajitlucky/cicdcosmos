import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePipelineStore } from '../stores/pipelineStore'
import { Button } from '../components/ui/Button'
import { PipelineVisualizer } from '../components/visualizers/PipelineVisualizer'
import { ExecutionTimeline } from '../components/visualizers/ExecutionTimeline'
import { DeploymentVisualizer } from '../components/visualizers/DeploymentVisualizer'
import { InspectorPanel } from '../components/layout/InspectorPanel'
import { 
  Play, Pause, GitCommit, RotateCcw,
  StepForward, LayoutGrid, Activity, ShieldAlert, 
  Settings2, Terminal as TerminalIcon,
  Layers, History,
  Share2, Info, TerminalSquare
} from 'lucide-react'
import { Card, CardContent } from '../components/ui/Card'
import { cn } from '../lib/utils'

// Specialized Lab Scenarios with Briefings
const simulationTemplates = [
  { 
    id: 'full-cycle', 
    name: 'Standard CI/CD', 
    icon: Activity, 
    briefing: 'Execute a full automated lifecycle. Observe how code moves from a local commit through build, test, and production deployment in a sequential flow.' 
  },
  { 
    id: 'parallel-dag', 
    name: 'Parallel DAG', 
    icon: Layers, 
    briefing: 'Watch high-performance orchestration in action. Multiple jobs execute simultaneously within stages to reduce total cycle time.' 
  },
  { 
    id: 'blue-green', 
    name: 'Immutable Swap', 
    icon: Share2, 
    briefing: 'Simulate a zero-downtime release. Traffic is shifted from an existing environment (Blue) to a new, identical environment (Green).' 
  },
  { 
    id: 'rollback-event', 
    name: 'Panic Rollback', 
    icon: History, 
    briefing: 'Detect a critical production failure and trigger an immediate state restoration to the last known stable artifact.' 
  },
  { 
    id: 'security-gate', 
    name: 'Security Audit', 
    icon: ShieldAlert, 
    briefing: 'Inject deep security scans into the pipeline. Watch how the system automatically blocks the release if vulnerabilities exceed the threshold.' 
  },
]

export function PipelineLab() {
  const {
    currentRun,
    isRunning,
    isPaused,
    isManualStepMode,
    logs,
    selectedStage,
    triggerPipeline,
    pausePipeline,
    resumePipeline,
    executeNextStep,
    rollbackDeployment,
    resetPipeline,
    selectStage
  } = usePipelineStore()

  const [activeScenario, setActiveScenario] = useState('full-cycle')
  const [commitMessage, setCommitMessage] = useState('feat: optimize pipeline core')

  const handleTrigger = (manual = false) => {
    triggerPipeline(commitMessage, manual)
  }

  const selectedStageData = selectedStage
    ? currentRun?.stages.find(s => s.id === selectedStage)
    : undefined

  const activeBriefing = simulationTemplates.find(t => t.id === activeScenario)?.briefing

  return (
    <div className="relative min-h-screen pt-20 pb-12 overflow-hidden bg-background font-sans">
      <div className="fixed inset-0 bg-grid opacity-[0.05] dark:opacity-[0.02] pointer-events-none" />
      
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 md:px-8 h-[calc(100vh-6rem)] flex flex-col gap-4">
        
        {/* Top Control Bar - Compact */}
        <header className="flex items-center justify-between bg-card/50 border border-border p-3 rounded-2xl backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-glow">
              <TerminalSquare className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-black tracking-widest uppercase">Orchestration_Deck<span className="text-primary">.v4</span></h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] mono text-muted-foreground uppercase">Target: </span>
                <span className="text-[10px] mono text-primary font-bold">{activeScenario.toUpperCase()}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-lg bg-background border border-border mr-2">
              <div className={cn("w-1.5 h-1.5 rounded-full", isRunning ? "bg-green-500 animate-pulse" : "bg-zinc-500")} />
              <span className="text-[9px] font-black mono text-muted-foreground uppercase">{isRunning ? 'Executing' : 'IDLE'}</span>
            </div>
            <Button variant="outline" size="sm" onClick={resetPipeline} disabled={!currentRun} className="h-8 text-[10px] font-bold border-destructive/20 text-destructive hover:bg-destructive/5">
              <RotateCcw className="h-3 w-3 mr-2" /> ABORT
            </Button>
          </div>
        </header>

        {/* Main Dashboard Grid */}
        <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
          
          {/* LEFT: Mission Selector & Briefing */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4 min-h-0">
            <Card className="flex-1 flex flex-col min-h-0 bg-card/30 border-border">
              <CardContent className="p-4 flex flex-col h-full gap-4">
                <div className="space-y-4">
                  <h2 className="text-[10px] font-black mono text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                    <LayoutGrid className="h-3 w-3" /> Select Scenario
                  </h2>
                  <div className="space-y-1 overflow-y-auto max-h-[30vh] pr-1 custom-scrollbar">
                    {simulationTemplates.map((sim) => (
                      <button
                        key={sim.id}
                        onClick={() => !isRunning && setActiveScenario(sim.id)}
                        disabled={isRunning}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                          activeScenario === sim.id 
                            ? "bg-primary/10 border-primary shadow-glow-sm" 
                            : "bg-background/50 border-border/50 hover:border-primary/30 disabled:opacity-50"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center border",
                          activeScenario === sim.id ? "bg-primary text-white border-primary" : "bg-muted text-muted-foreground border-border"
                        )}>
                          <sim.icon className="h-4 w-4" />
                        </div>
                        <span className={cn("font-bold text-[11px] uppercase tracking-tight", activeScenario === sim.id ? "text-foreground" : "text-muted-foreground")}>
                          {sim.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4 mt-auto">
                  <h2 className="text-[10px] font-black mono text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <Info className="h-3 w-3" /> Mission Briefing
                  </h2>
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 italic text-[11px] leading-relaxed text-muted-foreground">
                    {activeBriefing}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CENTER: Main Stage & Visualizer */}
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4 min-h-0 overflow-y-auto custom-scrollbar">
            {/* Control Deck - Highly Compact */}
            <Card className="bg-card/80 border-border shadow-xl shrink-0">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={commitMessage}
                      onChange={(e) => setCommitMessage(e.target.value)}
                      className="w-full h-10 bg-background border border-border rounded-lg px-4 font-mono text-xs focus:border-primary transition-all outline-none"
                      placeholder="Commit message..."
                      disabled={isRunning}
                    />
                    <GitCommit className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/30" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => handleTrigger(false)}
                      disabled={isRunning}
                      className="h-10 px-6 bg-primary text-white font-black text-xs shadow-glow"
                    >
                      <Play className="h-4 w-4 mr-2 fill-current" />
                      AUTO
                    </Button>
                    <Button
                      onClick={() => handleTrigger(true)}
                      disabled={isRunning}
                      variant="outline"
                      className="h-10 px-4 border-2 font-black text-muted-foreground"
                    >
                      <StepForward className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <AnimatePresence>
                  {isRunning && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="mt-4 pt-4 border-t border-border flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-black mono text-yellow-500 flex items-center gap-2">
                          <Settings2 className="h-3 w-3" /> DEBUGGER_ATTACHED
                        </span>
                        {isManualStepMode && (
                          <Button onClick={executeNextStep} size="sm" className="h-7 bg-green-600 text-[9px] font-black tracking-widest px-4">
                            ADVANCE_STEP
                          </Button>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={pausePipeline} disabled={isPaused} className="h-7 w-7"><Pause className="h-3 w-3" /></Button>
                        <Button variant="ghost" size="icon" onClick={resumePipeline} disabled={!isPaused} className="h-7 w-7"><Play className="h-3 w-3" /></Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>

            {/* Primary Visualizer Area */}
            <div className="flex-1 flex flex-col gap-4 min-h-0">
              <AnimatePresence mode="wait">
                {currentRun ? (
                  <motion.div 
                    key="active" 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    className="flex flex-col h-full gap-4"
                  >
                    <div className="flex-1 min-h-[300px] overflow-y-auto p-4 simulation-stage shadow-inner custom-scrollbar">
                      <PipelineVisualizer
                        stages={currentRun.stages}
                        onStageClick={selectStage}
                        selectedStage={selectedStage}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 shrink-0">
                      <div className="bg-card/50 rounded-xl border border-border p-4 shadow-lg h-full">
                        <div className="flex items-center gap-2 text-[9px] font-black mono text-muted-foreground uppercase mb-3">
                          <History className="h-3 w-3" /> Execution Timeline
                        </div>
                        <ExecutionTimeline pipelineRun={currentRun} />
                      </div>
                      <div className="bg-card/50 rounded-xl border border-border p-4 shadow-lg h-full">
                        <div className="flex items-center gap-2 text-[9px] font-black mono text-muted-foreground uppercase mb-3">
                          <Activity className="h-3 w-3" /> Node Telemetry
                        </div>
                        <DeploymentVisualizer
                          environment={currentRun.environment}
                          onRollback={rollbackDeployment}
                        />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50 border-2 border-dashed border-border rounded-3xl">
                    <Activity className="h-12 w-12 text-primary mb-4 animate-pulse" />
                    <h3 className="text-xl font-black">AWAITING_INSTRUCTION</h3>
                    <p className="text-[10px] mono mt-2">INITIALIZE TRIGGER SEQUENCE TO BEGIN</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Inspector & Data Logs */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4 min-h-0 overflow-y-auto custom-scrollbar">
            <section className="h-full flex flex-col gap-4">
              <div className="flex items-center gap-3 text-primary shrink-0">
                <TerminalIcon className="h-4 w-4" />
                <h2 className="font-bold uppercase tracking-widest text-[10px] mono">System_Reports</h2>
              </div>
              <div className="flex-1 min-h-0 bg-card/30 rounded-2xl border border-border">
                <InspectorPanel
                  logs={logs}
                  selectedStage={selectedStageData}
                />
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  )
}
