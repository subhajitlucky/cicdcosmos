import { motion, useScroll, useSpring } from 'framer-motion'
import { conceptCategories, concepts } from '../data/concepts'
import { Card, CardContent } from '../components/ui/Card'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Zap, Layers, GitBranch, Shield, Server, Rocket, AlertCircle, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '../lib/utils'

const categoryIcons: Record<string, React.ElementType> = {
  'CI Fundamentals': Zap,
  'Build Systems': Layers,
  'Testing & Quality Gates': Shield,
  'Artifacts & Registries': GitBranch,
  'Deployment Strategies': Server,
  'Pipeline Failures': AlertCircle,
  'Advanced DevOps': Rocket
}

export function ConceptMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div ref={containerRef} className="relative min-h-screen pt-20 pb-32 overflow-hidden">
      {/* Immersive Background */}
      <div className="fixed inset-0 bg-grid opacity-[0.03] pointer-events-none" />
      <div className="fixed inset-0 bg-gradient-to-b from-background via-background to-primary/5 pointer-events-none" />
      
      {/* Hero Header */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 mb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <Rocket className="h-3 w-3" />
            Learning Path v2.0
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tight text-balance">
            The DevOps <span className="text-primary">Backbone</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Follow the automated lifecycle of high-performing engineering teams. 
            From raw commit to global scale.
          </p>
        </motion.div>
      </section>

      {/* The Central Conduit */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-border/50 -translate-x-1/2 hidden lg:block">
          <motion.div 
            style={{ scaleY }}
            className="absolute top-0 left-0 w-full h-full bg-primary origin-top shadow-[0_0_15px_hsl(var(--primary))]"
          />
        </div>

        {/* Dynamic Phases */}
        <div className="space-y-48">
          {conceptCategories.map((category, index) => {
            const phaseConcepts = concepts.filter(c => c.category === category)
            const Icon = categoryIcons[category] || BookOpen
            const isEven = index % 2 === 0

            return (
              <div key={category} className="relative group">
                {/* Phase Marker */}
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block">
                  <motion.div 
                    whileInView={{ scale: [0, 1.2, 1], opacity: 1 }}
                    viewport={{ once: true }}
                    className="w-12 h-12 rounded-full bg-background border-4 border-primary flex items-center justify-center shadow-glow"
                  >
                    <Icon className="h-5 w-5 text-primary" />
                  </motion.div>
                </div>

                <div className={cn(
                  "flex flex-col lg:flex-row items-center gap-12 lg:gap-24",
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                )}>
                  {/* Phase Label & Info */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex-1 text-center lg:text-left"
                  >
                    <div className={cn(
                      "flex flex-col",
                      !isEven && "lg:items-end lg:text-right"
                    )}>
                      <span className="text-primary font-black mono text-xs tracking-widest mb-2 uppercase">Phase 0{index + 1}</span>
                      <h2 className="text-3xl md:text-4xl font-bold mb-4">{category}</h2>
                      <div className="h-[1px] w-24 bg-primary/30 mb-6 lg:mx-0 mx-auto" />
                      <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-8">
                        Technical implementation details and best practices for securing the {category.toLowerCase()} layer of your pipeline.
                      </p>
                      
                      <div className="flex items-center gap-4 text-[10px] mono text-zinc-500 uppercase font-black">
                        <span className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          {phaseConcepts.length} Modules
                        </span>
                        <span className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          Verified Path
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Concepts Grid */}
                  <div className="flex-[1.5] w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {phaseConcepts.map((concept, cIdx) => (
                        <motion.div
                          key={concept.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: cIdx * 0.1 }}
                        >
                          <Link to={`/concepts/${concept.slug}`}>
                            <Card className="group/card h-full bg-card/50 hover:bg-primary/5 border-white/5 hover:border-primary/30 transition-all duration-500 overflow-hidden relative">
                              {/* Technical Micro-decorations */}
                              <div className="absolute top-0 right-0 p-2 opacity-0 group-hover/card:opacity-100 transition-opacity">
                                <ChevronRight className="h-3 w-3 text-primary" />
                              </div>
                              
                              <CardContent className="p-6">
                                <h3 className="font-bold text-sm mb-3 group-hover/card:text-primary transition-colors flex items-center justify-between">
                                  {concept.title}
                                </h3>
                                <p className="text-muted-foreground text-[11px] leading-relaxed line-clamp-2 mb-4">
                                  {concept.description}
                                </p>
                                
                                <div className="flex items-center justify-between">
                                  <div className="flex gap-1">
                                    {[...Array(3)].map((_, i) => (
                                      <div key={i} className={cn(
                                        "w-1 h-1 rounded-full",
                                        i === 0 ? "bg-primary" : "bg-muted"
                                      )} />
                                    ))}
                                  </div>
                                  <span className="text-[9px] font-black mono text-zinc-600 uppercase">Module.ID: {concept.id.slice(0, 4)}</span>
                                </div>
                              </CardContent>
                            </Card>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Completion CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="relative z-10 max-w-4xl mx-auto px-6 mt-64 text-center"
      >
        <div className="p-12 rounded-3xl bg-primary/5 border-2 border-primary/20 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <h2 className="text-3xl font-bold mb-6">Ready to apply these concepts?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Step into the high-fidelity lab to simulate a complete industrial pipeline based on the modules you've explored.
          </p>
          <Link to="/lab">
            <button className="px-8 py-4 bg-primary text-white rounded-xl font-bold shadow-glow hover:shadow-glow-lg transition-all flex items-center gap-3 mx-auto">
              Launch Industrial Lab
              <ArrowRight className="h-5 w-5" />
            </button>
          </Link>
        </div>
      </motion.section>
    </div>
  )
}