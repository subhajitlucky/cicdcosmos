import { motion } from 'framer-motion'
import type { PipelineStage as PipelineStageType } from '../../types/pipeline'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { ChevronRight, Loader2, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

interface PipelineVisualizerProps {
  stages: PipelineStageType[]
  onStageClick: (stageId: string) => void
  selectedStage: string | null
}

export function PipelineVisualizer({ stages, onStageClick, selectedStage }: PipelineVisualizerProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
      case 'success':
        return <CheckCircle className="h-6 w-6 text-green-500" />
      case 'failed':
        return <XCircle className="h-6 w-6 text-red-500" />
      case 'waiting':
        return <AlertCircle className="h-6 w-6 text-yellow-500" />
      default:
        return <Clock className="h-6 w-6 text-muted-foreground/50" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'border-blue-500/30 bg-blue-500/5'
      case 'success':
        return 'border-green-500/30 bg-green-500/5'
      case 'failed':
        return 'border-red-500/30 bg-red-500/5'
      case 'waiting':
        return 'border-yellow-500/30 bg-yellow-500/5'
      default:
        return 'border-border/50'
    }
  }

  return (
    <div className="space-y-8">
      {stages.map((stage, index) => (
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.15, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <Card
            className={cn(
              'cursor-pointer transition-all duration-300 border-2 group relative overflow-hidden',
              getStatusColor(stage.status),
              selectedStage === stage.id && 'ring-2 ring-primary shadow-lg shadow-primary/10'
            )}
            onClick={() => onStageClick(stage.id)}
          >
            {/* Hover color overlay */}
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-all duration-300" />
            
            <div className="relative p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-background border flex items-center justify-center shadow-sm">
                    {getStatusIcon(stage.status)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-base">{stage.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge 
                        variant={stage.status === 'success' ? 'success' : stage.status === 'failed' ? 'destructive' : 'secondary'} 
                        className="text-[10px] uppercase tracking-wider px-2 py-0"
                      >
                        {stage.status}
                      </Badge>
                      {stage.startedAt && (
                        <span className="text-[10px] text-muted-foreground mono">
                          {new Date(stage.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                {stage.status === 'running' && (
                  <motion.div
                    className="h-4 w-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
                {stage.jobs.map((job, jobIndex) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + jobIndex * 0.05 }}
                    className="flex items-center gap-3 text-sm p-3 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/30 transition-all cursor-pointer group/job"
                  >
                    <div className="w-6 h-6 rounded-md bg-background flex items-center justify-center border shadow-sm flex-shrink-0">
                      {getStatusIcon(job.status)}
                    </div>
                    <span className="font-medium text-xs truncate flex-1 mono">{job.name}</span>
                    <ChevronRight className="h-3 w-3 text-muted-foreground/30 group-hover/job:translate-x-0.5 transition-transform" />
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
