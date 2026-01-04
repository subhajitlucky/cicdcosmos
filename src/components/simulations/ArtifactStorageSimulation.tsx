import { useState } from 'react'
import { Button } from '../ui/Button'
import { RotateCcw, Box, Save, HardDrive } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function ArtifactStorageSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [storedCount, setStoredCount] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  const runSimulation = async () => {
    setIsRunning(true)
    for (let i = 0; i < 3; i++) {
      setIsUploading(true)
      await new Promise(resolve => setTimeout(() => resolve(true), 1200))
      setStoredCount(prev => prev + 1)
      setIsUploading(false)
      await new Promise(resolve => setTimeout(() => resolve(true), 400))
    }
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setStoredCount(0)
    setIsUploading(false)
  }

  return (
    <div className="simulation-container rounded-xl p-6 space-y-6 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg flex items-center gap-2 text-foreground">
            <HardDrive className="h-4 w-4 text-primary" />
            Artifact Persistence
          </h3>
          <p className="text-[10px] text-muted-foreground mono mt-1 uppercase tracking-widest">Storage: S3_IMMUTABLE_VAULT</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning} className="h-8">
            <RotateCcw className="h-3 w-3" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning} className="h-8 shadow-glow-sm">
            <Save className="h-3 w-3 mr-2" />
            Archive
          </Button>
        </div>
      </div>

      <div className="relative h-56 simulation-stage rounded-lg grid grid-cols-2 p-8 bg-grid overflow-hidden">
        {/* Source: Build Output */}
        <div className="flex flex-col items-center justify-center gap-4 border-r border-border/50 relative">
          <div className="text-[9px] font-bold mono text-muted-foreground uppercase absolute top-0">Build Engine</div>
          <div className="relative">
            <div className="w-16 h-16 rounded-xl border-2 border-border bg-card flex items-center justify-center">
              <Box className="h-8 w-8 text-muted-foreground/30" />
            </div>
            {isUploading && (
              <motion.div
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: 100, opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute top-1/2 left-full -translate-y-1/2 z-20"
              >
                <Box className="h-6 w-6 text-primary" />
              </motion.div>
            )}
          </div>
        </div>

        {/* Destination: Vault */}
        <div className="flex flex-col items-center justify-center gap-4 relative">
          <div className="text-[9px] font-bold mono text-muted-foreground uppercase absolute top-0">Artifact Vault</div>
          <div className="grid grid-cols-2 gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={cn(
                "w-10 h-10 rounded-lg border-2 flex items-center justify-center transition-all duration-500",
                storedCount > i ? "border-primary bg-primary/10 shadow-glow-sm" : "border-border bg-muted/20"
              )}>
                {storedCount > i ? (
                  <Box className="h-5 w-5 text-primary" />
                ) : (
                  <div className="w-1 h-1 rounded-full bg-zinc-800" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-md terminal-window p-4 font-mono text-[10px] leading-relaxed">
        <div className="space-y-1 text-foreground">
          <p className="text-muted-foreground">{'>'} runner: compression complete. size: 142MB</p>
          <p className={cn(isUploading ? "text-primary animate-pulse" : "text-muted-foreground")}>
            [UPLOAD] streaming to s3://cosmos-artifacts/build_882.tar.gz...
          </p>
          {storedCount > 0 && <p className="text-green-500 font-bold">[DONE] artifact persistent. checksum: sha256_8f2a...e91</p>}
        </div>
      </div>
    </div>
  )
}
