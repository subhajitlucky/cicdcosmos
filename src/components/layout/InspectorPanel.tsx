import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { ScrollArea } from '../ui/ScrollArea'
import { Clock, CheckCircle, XCircle, Loader2, Terminal } from 'lucide-react'
import type { StageStatus } from '../../types/pipeline'
import { cn } from '../../lib/utils'

interface InspectorPanelProps {
  logs: Array<{ id: string; timestamp: Date; level: string; message: string }>
  selectedStage?: { name: string; status: StageStatus; jobs: Array<{ name: string; status: StageStatus }> }
}

export function InspectorPanel({ logs, selectedStage }: InspectorPanelProps) {
  const getStatusIcon = (status: StageStatus) => {
    switch (status) {
      case 'running':
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground/50" />
    }
  }

  const getStatusBadge = (status: StageStatus) => {
    const variantMap: Record<StageStatus, "info" | "success" | "destructive" | "secondary" | "warning"> = {
      running: 'info',
      success: 'success',
      failed: 'destructive',
      pending: 'secondary',
      skipped: 'secondary',
      waiting: 'warning'
    }
    return <Badge variant={variantMap[status]} className="text-[10px] px-2 py-0 h-4 uppercase">{status}</Badge>
  }

  return (
    <div className="h-full flex flex-col gap-4 overflow-hidden">
      {/* Selected Stage */}
      <div className="shrink-0">
        {selectedStage ? (
          <Card className="bg-background/50 border-border/50 overflow-hidden shadow-sm">
            <CardHeader className="p-4 pb-3 flex flex-row items-center justify-between gap-4">
              <CardTitle className="text-xs font-black uppercase tracking-widest truncate">{selectedStage.name}</CardTitle>
              {getStatusBadge(selectedStage.status)}
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="space-y-1">
                {selectedStage.jobs.map((job, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 border border-transparent hover:border-border transition-all"
                  >
                    {getStatusIcon(job.status)}
                    <span className="text-[10px] font-bold mono truncate flex-1">{job.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="p-6 rounded-xl border-2 border-dashed border-border/30 text-center bg-muted/5">
            <p className="text-[10px] mono text-muted-foreground uppercase tracking-widest">
              Select stage for details
            </p>
          </div>
        )}
      </div>

      {/* Execution Logs */}
      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex-1 rounded-xl terminal-window border border-border/50 shadow-inner overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/5 shrink-0">
            <span className="text-[9px] mono terminal-text-muted uppercase font-bold tracking-widest">Live_Output_Stream</span>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-1.5">
              {logs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 terminal-text-muted opacity-30">
                  <Terminal className="h-8 w-8 mb-2" />
                  <span className="text-[10px] mono">NO_ACTIVE_STREAM</span>
                </div>
              ) : (
                logs.map((log) => (
                  <div 
                    key={log.id} 
                    className="flex gap-2.5 leading-relaxed group"
                  >
                    <span className="terminal-text-muted shrink-0 select-none text-[9px] mono opacity-40">
                      {log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] mono break-all",
                        log.level === 'error'
                          ? 'text-red-400'
                          : log.level === 'success'
                          ? 'terminal-text-success font-bold'
                          : log.level === 'warning'
                          ? 'text-yellow-400'
                          : 'text-zinc-300'
                      )}
                    >
                      {log.message}
                    </span>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
