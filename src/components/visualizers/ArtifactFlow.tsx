import { motion } from 'framer-motion'
import type { Artifact } from '../../types/pipeline'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Package, Image, FileText, Layers } from 'lucide-react'
import { Badge } from '../ui/Badge'

interface ArtifactFlowProps {
  artifacts: Artifact[]
}

export function ArtifactFlow({ artifacts }: ArtifactFlowProps) {
  const getArtifactIcon = (type: string) => {
    switch (type) {
      case 'docker-image':
        return <Image className="h-5 w-5 text-blue-500" />
      case 'test-report':
        return <FileText className="h-5 w-5 text-green-500" />
      case 'deployment-manifest':
        return <Layers className="h-5 w-5 text-purple-500" />
      default:
        return <Package className="h-5 w-5 text-orange-500" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
            <Package className="h-5 w-5 text-primary" />
          </div>
          Artifacts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {artifacts.length === 0 ? (
            <div className="text-center text-muted-foreground py-12 px-4">
              <div className="w-16 h-16 rounded-2xl bg-muted/30 flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <p>No artifacts generated yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {artifacts.map((artifact, index) => (
                <motion.div
                  key={artifact.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border-2 rounded-xl hover:border-primary/30 hover:bg-accent/30 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-muted/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {getArtifactIcon(artifact.type)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{artifact.name}</div>
                      <div className="text-xs text-muted-foreground">{artifact.size}</div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">{artifact.type}</Badge>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
