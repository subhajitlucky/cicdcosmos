import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, GitBranch, Terminal, Cpu, Zap, Activity } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function WebhookTriggerSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'push' | 'dispatch' | 'received'>('idle')
  const [packets, setPackets] = useState<number[]>([])

  const runSimulation = () => {
    setIsRunning(true)
    setPhase('push')
    
    // 1. Initial Push Spark
    setTimeout(() => {
      setPhase('dispatch')
      setPackets([1, 2, 3, 4, 5])
    }, 800)

    // 2. Data Transmission Flow
    setTimeout(() => {
      setPhase('received')
      setPackets([])
    }, 2800)

    // 3. Process complete
    setTimeout(() => {
      setIsRunning(false)
    }, 4000)
  }

  const reset = () => {
    setIsRunning(false)
    setPhase('idle')
    setPackets([])
  }

  return (
    <div className="simulation-container rounded-xl p-8 space-y-10 relative overflow-hidden group text-foreground">
      {/* Decorative scanner line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5 dark:opacity-10">
        <motion.div 
          animate={{ y: ['0%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="w-full h-[1px] bg-primary shadow-[0_0_15px_hsl(var(--primary))]"
        />
      </div>

      <div className="flex items-center justify-between relative z-10">
        <div>
          <h3 className="font-bold text-xl flex items-center gap-3 text-foreground tracking-tight">
            <div className="relative">
              <Zap className="h-5 w-5 text-primary fill-primary/20" />
              <motion.div 
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 blur-sm text-primary"
              >
                <Zap className="h-5 w-5" />
              </motion.div>
            </div>
            Trigger.System_v2
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 flex items-center gap-2 font-bold">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            REALTIME_WEBHOOK_LISTENER_ACTIVE
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-9">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-9 px-6 font-bold shadow-glow-sm">
            <Play className="h-4 w-4 mr-2 fill-current" />
            PUSH_CODE
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-2xl flex items-center justify-between px-16 overflow-hidden">
        {/* Source Node */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="relative">
            <motion.div
              animate={phase === 'push' ? { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] } : {}}
              className={cn(
                "w-20 h-20 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 relative z-10",
                phase !== 'idle' 
                  ? "border-primary bg-primary/10 shadow-[0_0_30px_hsla(var(--primary),0.3)]" 
                  : "border-border bg-card shadow-sm"
              )}
            >
              <GitBranch className={cn("h-10 w-10 transition-colors duration-300", phase !== 'idle' ? "text-primary" : "text-muted-foreground")} />
              
              {/* Internal Data Rings */}
              {phase !== 'idle' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1.5 }}
                  className="absolute inset-0 border border-primary/30 rounded-2xl pointer-events-none"
                />
              )}
            </motion.div>
            
            {/* Status light */}
            <div className={cn(
              "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-background z-20 transition-colors duration-500",
              phase !== 'idle' ? "bg-primary shadow-[0_0_8px_hsl(var(--primary))]" : "bg-muted-foreground/30"
            )} />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] mono text-muted-foreground">Origin.Repo</span>
        </div>

        {/* The Energy Flow Conduit */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-32 h-12">
          {/* Main cable */}
          <div className="h-[2px] w-full bg-border/50 dark:bg-border relative overflow-hidden">
            {/* Ambient pulse */}
            <motion.div 
              animate={{ opacity: [0.05, 0.15, 0.05] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-primary"
            />
            
            {/* Energy Packets */}
            <AnimatePresence>
              {packets.map((p, i) => (
                <motion.div
                  key={`${p}-${i}`}
                  initial={{ left: '-5%', opacity: 0 }}
                  animate={{ 
                    left: ['0%', '105%'], 
                    opacity: [0, 1, 1, 0],
                    scaleY: [1, 2, 1] 
                  }}
                  transition={{ 
                    duration: 1.2, 
                    delay: i * 0.15, 
                    repeat: Infinity,
                    ease: "anticipate"
                  }}
                  className="absolute top-0 h-full w-12 bg-gradient-to-r from-transparent via-primary to-foreground dark:to-white blur-[1px] shadow-[0_0_15px_hsl(var(--primary))]"
                >
                  {/* Leading Spark */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-foreground dark:bg-white blur-[2px]" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {/* Activity Labels */}
          {phase === 'dispatch' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute -top-8 left-1/2 -translate-x-1/2 text-[9px] mono text-primary font-bold uppercase tracking-tighter"
            >
              Stream: 1024kbps
            </motion.div>
          )}
        </div>

        {/* Destination Node */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="relative">
            <motion.div
              animate={phase === 'received' ? { 
                scale: [1, 1.05, 1],
                boxShadow: ['0 0 0px 0px hsla(var(--primary),0)', '0 0 40px 5px hsla(var(--primary),0.4)', '0 0 0px 0px hsla(var(--primary),0)']
              } : {}}
              transition={{ repeat: phase === 'received' ? Infinity : 0, duration: 1.5 }}
              className={cn(
                "w-20 h-20 rounded-2xl border flex items-center justify-center transition-all duration-500 relative z-10",
                phase === 'received' 
                  ? "border-primary bg-primary/10 shadow-glow" 
                  : "border-border bg-card shadow-sm"
              )}
            >
              {phase === 'received' ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Cpu className="h-10 w-10 text-primary" />
                </motion.div>
              ) : (
                <Terminal className={cn("h-10 w-10 transition-colors duration-300", phase !== 'idle' ? "text-primary" : "text-muted-foreground")} />
              )}
            </motion.div>
            
            {/* Processing Activity */}
            {phase === 'received' && (
              <div className="absolute -inset-2 pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                    className="absolute inset-0 border border-primary/20 rounded-3xl"
                  />
                ))}
              </div>
            )}
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] mono text-muted-foreground">CI.Dispatcher</span>
        </div>
      </div>

      {/* Terminal Footer - High Contrast Premium Look */}
      <div className="rounded-xl terminal-window p-6 font-mono text-[11px] leading-relaxed shadow-lg relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="terminal-text-muted uppercase tracking-widest text-[9px] font-bold ml-2">Internal_Event_Log</span>
          </div>
          <div className="flex items-center gap-2 terminal-text-muted text-[9px] font-bold">
            <Activity className="h-3 w-3" />
            HTTPS / TLS 1.3
          </div>
        </div>

        {/* Dynamic Log Lines */}
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {(phase === 'push' || phase === 'dispatch' || phase === 'received') && (
              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex items-start gap-3 group"
              >
                <span className="terminal-text-primary font-bold opacity-50 shrink-0 select-none">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                <span className="text-foreground transition-colors">
                  <span className="terminal-text-primary font-black mr-2 text-[10px]">SYS:</span> Incoming <span className="border-b border-primary/30 font-bold">git_push</span> event detected on branch: <span className="terminal-text-primary underline decoration-primary/20 font-bold">main</span>
                </span>
              </motion.div>
            )}
            
            {(phase === 'dispatch' || phase === 'received') && (
              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-3 group"
              >
                <span className="terminal-text-primary font-bold opacity-50 shrink-0 select-none">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                <span className="text-foreground transition-colors">
                  <span className="terminal-text-primary font-black mr-2 text-[10px]">HOOK:</span> Packing payload (SHA256: 8f2a...e91) {'->'} Negotiating handshake...
                </span>
              </motion.div>
            )}

            {phase === 'received' && (
              <motion.div 
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3 group"
              >
                <span className="terminal-text-success font-bold opacity-50 shrink-0 select-none">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                <span className="text-foreground transition-colors">
                  <span className="terminal-text-success font-black mr-2 text-[10px]">AUTH:</span> Webhook signature verified. <span className="bg-green-500/10 text-green-600 dark:text-green-400 px-1.5 py-0.5 rounded font-bold border border-green-500/20">HTTP 202 ACCEPTED</span>. Pipeline #882 launched.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          
          {phase === 'idle' && (
            <div className="flex items-center justify-center py-4 terminal-text-muted mono italic animate-pulse">
              Waiting for network activity...
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
