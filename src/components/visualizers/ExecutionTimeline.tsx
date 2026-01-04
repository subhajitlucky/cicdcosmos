import { motion } from 'framer-motion'
import type { PipelineRun, PipelineStage } from '../../types/pipeline'
import { Card, CardContent } from '../ui/Card'
import { cn } from '../../lib/utils'

interface ExecutionTimelineProps {
  pipelineRun: PipelineRun | null
}

export function ExecutionTimeline({ pipelineRun }: ExecutionTimelineProps) {
  if (!pipelineRun) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="text-center text-muted-foreground">
            <p>Start a pipeline run to see the execution timeline</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const startTime = pipelineRun.createdAt.getTime()
  // Use a stable reference for "now" during render
  const now = new Date().getTime()
  const endTime = pipelineRun.completedAt?.getTime() || now
  const totalDuration = Math.max(endTime - startTime, 1000)

  const getStageStyle = (stage: PipelineStage) => {
    const stageStart = stage.startedAt?.getTime() || startTime
    const stageEnd = stage.completedAt?.getTime() || now
    const stageDuration = stageEnd - stageStart

    const leftPercent = ((stageStart - startTime) / totalDuration) * 100
    const widthPercent = (stageDuration / totalDuration) * 100

    let bgColor = 'bg-muted-foreground'
    if (stage.status === 'success') bgColor = 'bg-green-500'
    if (stage.status === 'failed') bgColor = 'bg-red-500'
    if (stage.status === 'running') bgColor = 'bg-blue-500'
    if (stage.status === 'waiting') bgColor = 'bg-yellow-500'

    return {
      left: `${leftPercent}%`,
      width: widthPercent,
      backgroundColor: bgColor
    }
  }

  return (
    <Card>
      <CardContent className="p-8">
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-lg mb-3">Execution Timeline</h3>
            <div className="relative h-20 bg-muted rounded-2xl overflow-hidden border-2">
              {pipelineRun.stages.map((stage) => {
                const style = getStageStyle(stage);
                return (
                  <motion.div
                    key={stage.id}
                    initial={{ width: 0 }}
                    animate={{ width: `${style.width}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className={cn(
                      'absolute h-full rounded-r-lg shadow-lg',
                      style.backgroundColor
                    )}
                    style={{ left: style.left }}
                    title={`${stage.name}: ${stage.completedAt && stage.startedAt ? `${((stage.completedAt.getTime() - stage.startedAt.getTime()) / 1000).toFixed(1)}s` : 'running'}`}
                  />
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-muted-foreground mb-1 font-medium">Started</div>
              <div className="font-bold">{pipelineRun.createdAt.toLocaleTimeString()}</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-muted-foreground mb-1 font-medium">Duration</div>
              <div className="font-bold">{((totalDuration) / 1000).toFixed(1)}s</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-muted-foreground mb-1 font-medium">Commit</div>
              <div className="font-bold font-mono">{pipelineRun.commitHash}</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/30">
              <div className="text-muted-foreground mb-1 font-medium">Status</div>
              <div className={cn(
                'font-bold',
                pipelineRun.status === 'success' ? 'text-green-500' : pipelineRun.status === 'failed' ? 'text-red-500' : 'text-blue-500'
              )}>
                {pipelineRun.status}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
