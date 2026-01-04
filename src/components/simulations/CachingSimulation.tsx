import { useState } from 'react'
import { Button } from '../ui/Button'
import { Play, RotateCcw, Database } from 'lucide-react'
import { motion } from 'framer-motion'

interface CachedDeps {
  name: string
  cached: boolean
  time: number
}

export function CachingSimulation() {
  const [isRunning, setIsRunning] = useState(false)
  const [cacheHits, setCacheHits] = useState(0)
  const [deps, setDeps] = useState<CachedDeps[]>([
    { name: 'react', cached: false, time: 2000 },
    { name: 'lodash', cached: false, time: 1500 },
    { name: 'axios', cached: false, time: 1800 }
  ])

  const runSimulation = () => {
    setIsRunning(true)
    setCacheHits(0)
    
    let currentTime = 0
    deps.forEach((dep, idx) => {
      setTimeout(() => {
        setDeps(prev => {
          const newDeps = [...prev]
          const isCached = idx > 0
          newDeps[idx] = { ...dep, cached: isCached, time: isCached ? 150 : dep.time }
          if (isCached) setCacheHits(prev => prev + 1)
          return newDeps
        })
      }, currentTime)
      currentTime += idx === 0 ? 2000 : 150
    })
    
    setTimeout(() => setIsRunning(false), 5000)
  }

  const reset = () => {
    setIsRunning(false)
    setCacheHits(0)
    setDeps([
      { name: 'react', cached: false, time: 2000 },
      { name: 'lodash', cached: false, time: 1500 },
      { name: 'axios', cached: false, time: 1800 }
    ])
  }

  return (
    <div className="simulation-stage rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg">Caching Demo</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={reset} disabled={isRunning}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button size="sm" onClick={runSimulation} disabled={isRunning}>
            <Play className="h-4 w-4 mr-2" />
            Run
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-5 w-5 text-primary" />
          <span className="font-bold text-sm">Dependency Cache</span>
          {cacheHits > 0 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="ml-auto text-xs text-primary font-bold"
            >
              {cacheHits} cache hits!
            </motion.span>
          )}
        </div>

        {deps.map((dep, idx) => (
          <motion.div
            key={dep.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`flex items-center gap-4 p-4 rounded-xl border-2 ${
              dep.cached ? 'bg-green-500/10 border-green-500' : 'bg-muted/50 border-muted'
            }`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              dep.cached ? 'bg-green-500/20' : 'bg-blue-500/20'
            }`}>
              <Database className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm">{dep.name}</div>
              <div className="text-xs text-muted-foreground">
                {dep.cached ? '🚀 From Cache' : 'Downloading...'}
              </div>
            </div>
            <div className="text-right">
              <div className={`text-xs font-bold ${dep.cached ? 'text-green-500' : 'text-muted-foreground'}`}>
                {dep.cached ? '~150ms' : '~' + dep.time + 'ms'}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-xs text-muted-foreground space-y-1">
        <p>1. First build downloads all dependencies</p>
        <p>2. Subsequent builds use cached dependencies</p>
        <p>3. Caching dramatically speeds up builds</p>
      </div>
    </div>
  )
}
