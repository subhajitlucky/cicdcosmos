import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Box, Layers, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function DockerBuildSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [layers, setLayers] = useState<number>(0)

  const layerItems = [
    { name: 'FROM alpine:latest', size: '5MB' },
    { name: 'RUN apk add nodejs', size: '42MB' },
    { name: 'COPY . /app', size: '12MB' },
    { name: 'CMD ["npm", "start"]', size: '0MB' }
  ]

  const runSimulation = async () => {
    setIsRunning(true)
    setLayers(0)
    for (let i = 0; i < layerItems.length; i++) {
      await new Promise(resolve => setTimeout(() => resolve(true), 1000))
      setLayers(prev => prev + 1)
    }
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setLayers(0)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden text-foreground">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Box className="h-4 w-4 text-primary" />
            Container Emission
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Engine: DOCKER_V20_PROD</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Play className="h-3 w-3 mr-2" />
            Build Image
          </Button>
        </div>
      </div>

      <div className="relative h-64 simulation-stage rounded-lg flex flex-col-reverse items-center justify-end p-8 bg-grid gap-1 overflow-hidden">
        {layerItems.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={layers > i ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0 }}
            className={cn(
              "w-full max-w-sm h-10 border-2 rounded-lg flex items-center justify-between px-4 transition-all",
              layers === i + 1 ? "border-primary bg-primary/10 shadow-glow-sm" : "border-border bg-muted/20"
            )}
          >
            <div className="flex items-center gap-3">
              <Layers className={cn("h-4 w-4", layers === i + 1 ? "text-primary" : "text-muted-foreground/30")} />
              <span className="text-[10px] font-bold mono uppercase">{item.name}</span>
            </div>
            <span className="text-[9px] mono text-muted-foreground">{item.size}</span>
          </motion.div>
        ))}
        
        {layers === 4 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-green-500 text-[10px] font-black mono"
          >
            <ShieldCheck className="h-3 w-3" />
            MANIFEST_SIGNED
          </motion.div>
        )}
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} docker build -t cosmos-app:latest .</p>
          {layerItems.map((item, i) => (
            layers > i && (
              <p key={i} className={cn(layers === i + 1 ? "text-primary" : "text-muted-foreground")}>
                STEP {i+1}/{layerItems.length} : {item.name}
              </p>
            )
          ))}
          {layers === 4 && <p className="text-green-500 font-bold">[DONE] Successfully tagged cosmos-app:latest</p>}
        </div>
      </div>
    </div>
  )
}
