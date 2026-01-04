import { motion } from 'framer-motion'
import type { Environment } from '../../types/pipeline'
import { Card, CardContent } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Server, CheckCircle, XCircle, Loader2, RotateCcw } from 'lucide-react'

interface DeploymentVisualizerProps {
  environment: Environment | undefined
  onRollback?: () => void
}

export function DeploymentVisualizer({ environment, onRollback }: DeploymentVisualizerProps) {
  if (!environment) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="text-center text-muted-foreground">
            <div className="w-16 h-16 rounded-2xl bg-muted/30 flex items-center justify-center mx-auto mb-4">
              <Server className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <p>No deployment active</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getStatusIcon = () => {
    switch (environment.status) {
      case 'deployed':
        return <CheckCircle className="h-6 w-6 text-green-500" />
      case 'deploying':
        return <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
      case 'failed':
        return <XCircle className="h-6 w-6 text-red-500" />
      case 'rolling-back':
        return <RotateCcw className="h-6 w-6 text-yellow-500 animate-spin" />
      default:
        return <Server className="h-6 w-6 text-muted-foreground" />
    }
  }

  const getTrafficShift = () => {
    if (environment.status === 'deploying') {
      return 50
    }
    if (environment.status === 'deployed') {
      return 100
    }
    return 0
  }

  return (
    <Card>
      <CardContent className="p-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center shadow-lg">
                {getStatusIcon()}
              </div>
              <div>
                <h3 className="font-bold text-lg">{environment.name}</h3>
                <div className="text-sm text-muted-foreground font-mono">
                  v{environment.version}
                </div>
              </div>
            </div>
            <Badge variant={environment.status === 'deployed' ? 'success' : 'secondary'} className="text-sm px-3 py-1">
              {environment.status}
            </Badge>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="font-medium text-muted-foreground">Traffic Shift</span>
              <span className="font-bold text-lg">{getTrafficShift()}%</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden border-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${getTrafficShift()}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-primary rounded-full shadow-lg shadow-primary/30"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-muted/30">
            <div className="text-sm mb-2 font-medium text-muted-foreground">Deployment Strategy</div>
            <Badge variant="outline" className="text-sm">{environment.deploymentStrategy}</Badge>
          </div>

          {environment.status === 'deployed' && onRollback && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onRollback}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-destructive border-2 border-destructive rounded-xl hover:bg-destructive/10 transition-all shadow-lg"
            >
              <RotateCcw className="h-5 w-5" />
              Rollback Deployment
            </motion.button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
