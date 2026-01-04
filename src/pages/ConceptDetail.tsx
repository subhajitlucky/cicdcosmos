import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { concepts } from '../data/concepts'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ArrowLeft, AlertTriangle, Lightbulb, Code as CodeIcon, Activity, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react'
import { Code } from '../components/ui/Code'
import { ConceptSimulation } from '../components/simulations/ConceptSimulation'

export function ConceptDetail() {
  const { slug } = useParams<{ slug: string }>()
  const concept = concepts.find(c => c.slug === slug)

  if (!concept) {
    return (
      <div className="container mx-auto px-6 lg:px-12 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Concept Not Found</h1>
        <Link to="/concepts">
          <Button size="lg">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Backbone
          </Button>
        </Link>
      </div>
    )
  }

  const currentIndex = concepts.findIndex(c => c.id === concept.id)
  const prevConcept = currentIndex > 0 ? concepts[currentIndex - 1] : null
  const nextConcept = currentIndex < concepts.length - 1 ? concepts[currentIndex + 1] : null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen pt-20 pb-32 overflow-hidden"
    >
      {/* Visual Decorations */}
      <div className="fixed inset-0 bg-grid opacity-[0.02] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Navigation Breadcrumb */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="mb-12"
        >
          <Link 
            to="/concepts" 
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-[10px] uppercase tracking-[0.2em] mono"
          >
            <ChevronLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
            Back to Backbone
          </Link>
        </motion.div>

        {/* Hero Header - Full Width */}
        <header className="mb-20 border-b border-white/5 pb-12">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mono">
                Module.{concept.category.split(' ')[0]}
              </span>
              <span className="text-zinc-500 text-[10px] font-black mono uppercase">ID: {concept.id.toUpperCase()}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-balance max-w-5xl leading-[1.1]">
              {concept.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-4xl">
              {concept.description}
            </p>
          </motion.div>
        </header>

        {/* Content Flow */}
        <div className="space-y-24">
          
          {/* Row 1: Knowledge & Spec Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Mental Model */}
            <motion.section
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <div className="flex items-center gap-3 mb-6 text-primary">
                <Lightbulb className="h-5 w-5" />
                <h2 className="font-bold uppercase tracking-[0.15em] text-xs mono">Mental Model Breakdown</h2>
              </div>
              <Card className="h-[calc(100%-2.5rem)] bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl relative overflow-hidden flex items-center">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary/50" />
                <CardContent className="p-10 text-xl leading-relaxed text-foreground/90 italic font-medium">
                  "{concept.mentalModel}"
                </CardContent>
              </Card>
            </motion.section>

            {/* Technical Spec */}
            <motion.section
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6 text-primary">
                <CodeIcon className="h-5 w-5" />
                <h2 className="font-bold uppercase tracking-[0.15em] text-xs mono">Industrial Configuration</h2>
              </div>
              <div className="terminal-window rounded-xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between p-3 border-b border-white/5 bg-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/50" />
                  </div>
                  <span className="text-[9px] mono terminal-text-muted">manifest.yaml</span>
                </div>
                <div className="p-2">
                  <Code code={concept.example} />
                </div>
              </div>
            </motion.section>
          </div>

          {/* Row 2: Live Lab - FULL WIDTH */}
          {concept.simulationType && (
            <motion.section
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-6">
                <div className="flex items-center gap-4 text-primary">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-black uppercase tracking-[0.2em] text-sm mono">Industrial Simulation Lab</h2>
                    <p className="text-[10px] text-zinc-500 mono mt-1 uppercase">ENVIRONMENT: ISOLATED_RUNTIME_V4</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex flex-col items-end mr-4">
                    <span className="text-[10px] font-black mono text-green-500 uppercase tracking-widest">System Online</span>
                    <span className="text-[8px] mono text-zinc-600">LATENCY: 14MS</span>
                  </div>
                  <div className="px-3 py-1 rounded bg-green-500/10 border border-green-500/30 text-green-500 text-[10px] font-black uppercase tracking-tighter mono animate-pulse">
                    Live_Link
                  </div>
                </div>
              </div>
              
              <div className="simulation-container overflow-visible">
                <ConceptSimulation concept={concept} />
              </div>
            </motion.section>
          )}

          {/* Row 3: Insights & Metadata */}
          <div className="grid lg:grid-cols-2 gap-12 pt-12 border-t border-white/5">
            {/* Misconceptions */}
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8 text-orange-500">
                <AlertTriangle className="h-5 w-5" />
                <h2 className="font-bold uppercase tracking-[0.15em] text-xs mono">Common Misconceptions</h2>
              </div>
              <div className="grid gap-4">
                {concept.misconceptions.map((m, i) => (
                  <div 
                    key={i} 
                    className="p-5 rounded-2xl bg-orange-500/[0.03] border border-orange-500/10 flex items-start gap-4 transition-all hover:bg-orange-500/[0.07] hover:border-orange-500/20 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-orange-500/40 mt-1.5 shrink-0 group-hover:bg-orange-500 transition-colors" />
                    <span className="text-sm text-muted-foreground leading-relaxed font-medium">{m}</span>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Technical Metadata */}
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-3 mb-8 text-zinc-500">
                <ShieldCheck className="h-5 w-5" />
                <h2 className="font-bold uppercase tracking-[0.15em] text-xs mono">Technical Protocol</h2>
              </div>
              
              <div className="grid gap-6">
                {[
                  { label: 'Standard', value: 'IEEE_DEVOPS_ISO_9001' },
                  { label: 'Security', value: 'AES_256_ENCRYPTED' },
                  { label: 'Runtime', value: 'V8_EMULATOR_ACTIVE' },
                  { label: 'Integrity', value: 'SHA_256_VERIFIED' }
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 border-b border-white/5">
                    <span className="text-[10px] font-black mono text-zinc-600 uppercase tracking-widest">{item.label}</span>
                    <span className="text-xs font-bold text-foreground mono">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>
        </div>

        {/* Bottom Navigation - Industrial Style */}
        <footer className="mt-48">
          <div className="flex flex-col sm:flex-row justify-between items-stretch gap-6">
            {prevConcept ? (
              <Link to={`/concepts/${prevConcept.slug}`} className="flex-1 group">
                <div className="h-full p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:border-primary/30 transition-all">
                  <span className="text-[10px] mono text-zinc-600 uppercase tracking-[0.2em] block mb-4">Previous Module</span>
                  <div className="flex items-center gap-4 text-foreground group-hover:text-primary transition-colors">
                    <ChevronLeft className="h-6 w-6 transition-transform group-hover:-translate-x-2" />
                    <span className="text-xl font-bold tracking-tight">{prevConcept.title}</span>
                  </div>
                </div>
              </Link>
            ) : <div className="flex-1" />}

            {nextConcept && (
              <Link to={`/concepts/${nextConcept.slug}`} className="flex-1 group">
                <div className="h-full p-8 rounded-2xl border border-white/5 bg-white/[0.01] hover:border-primary/30 text-right transition-all">
                  <span className="text-[10px] mono text-zinc-600 uppercase tracking-[0.2em] block mb-4">Up Next</span>
                  <div className="flex items-center gap-4 justify-end text-foreground group-hover:text-primary transition-colors">
                    <span className="text-xl font-bold tracking-tight">{nextConcept.title}</span>
                    <ChevronRight className="h-6 w-6 transition-transform group-hover:translate-x-2" />
                  </div>
                </div>
              </Link>
            )}
          </div>
        </footer>
      </div>
    </motion.div>
  )
}
