import { motion } from 'framer-motion'
import { ArrowRight, GitBranch, Zap, Shield, Rocket, PlayCircle, Activity, CheckCircle2, AlertCircle, ChevronRight, Share2, Network, Server, Box as BoxIcon } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent } from '../components/ui/Card'
import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

export function Home() {
  const stats = [
    { label: 'Technical Modules', value: '29+', icon: BookOpen },
    { label: 'Live Simulations', value: '11', icon: Activity },
    { label: 'Industrial Standards', value: '100%', icon: ShieldCheck }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen pt-20 pb-32 overflow-hidden"
    >
      {/* Dynamic Background */}
      <div className="fixed inset-0 bg-grid opacity-[0.03] pointer-events-none" />
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      
      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 mb-48">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8">
              <Activity className="h-3 w-3" />
              Core_Orchestrator_v2.4
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9]">
              Engineering the <span className="text-primary">Pipeline.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              A premium, high-fidelity platform for mastering the automated lifecycle. 
              Visualize the transition from <span className="text-foreground font-bold">raw commit</span> to <span className="text-foreground font-bold">global scale.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/concepts">
                <Button size="lg" className="h-14 px-8 bg-primary text-white font-black shadow-glow hover:shadow-glow-lg transition-all gap-3 group">
                  Enter the Backbone
                  <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/lab">
                <Button variant="outline" size="lg" className="h-14 px-8 border-2 hover:bg-primary/5 gap-3 font-bold group">
                  <PlayCircle className="h-5 w-5 transition-transform group-hover:scale-110 text-primary" />
                  Industrial Lab
                </Button>
              </Link>
            </div>

            {/* Platform Stats */}
            <div className="mt-16 flex items-center gap-12 border-t border-white/5 pt-12">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-2xl font-black text-foreground">{stat.value}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Visual: Abstract Pipeline Pulse */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square">
              {/* Spinning technical rings */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20 + i * 10, repeat: Infinity, ease: "linear" }}
                  className={cn(
                    "absolute inset-0 border border-dashed rounded-full",
                    i === 0 ? "border-primary/20" : i === 1 ? "border-primary/10" : "border-primary/5"
                  )}
                  style={{ margin: `${i * 15}%` }}
                />
              ))}
              
              {/* Central Core */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center shadow-glow">
                  <Rocket className="h-12 w-12 text-primary" />
                </div>
              </div>

              {/* Orbital Nodes */}
              {[Zap, Shield, Server, BoxIcon].map((Icon, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    rotate: -360,
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                    y: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: i }
                  }}
                  className="absolute"
                  style={{ 
                    top: '50%', 
                    left: '50%', 
                    transform: `rotate(${i * 90}deg) translateX(180px)` 
                  }}
                >
                  <div className="w-12 h-12 rounded-xl bg-background border border-primary/30 flex items-center justify-center shadow-lg">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The System Comparison: Audit View */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 mb-48">
        <header className="text-center mb-20 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">System Reliability Audit</h2>
          <p className="text-muted-foreground mono text-xs uppercase tracking-[0.2em]">Comparison: Manual_vs_Automated</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Legacy Block */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <Card className="h-full bg-red-500/5 dark:bg-red-500/10 border-red-500/20 dark:border-red-500/30 overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-red-500/30" />
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-600 dark:text-red-500 border border-red-500/30">
                    <AlertCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-red-600 dark:text-red-500 uppercase tracking-tight">Legacy Manual</h3>
                    <p className="text-[10px] mono text-red-600/60 dark:text-red-500/50">Status: CRITICAL_DRIFT</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    'Human dependency at every gate',
                    'Production environment drift',
                    'Untested artifacts in registry',
                    'Difficult, non-atomic rollbacks'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-red-500/5 dark:bg-black/20 border border-red-500/10 dark:border-white/5 group-hover:border-red-500/30 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                      <span className="text-xs text-muted-foreground dark:text-zinc-400 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* CI/CD Block */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full bg-primary/5 dark:bg-primary/10 border-primary/20 dark:border-primary/30 overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30" />
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/30">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-primary uppercase tracking-tight">Automated CI/CD</h3>
                    <p className="text-[10px] mono text-primary/60 dark:text-primary/50">Status: OPTIMIZED</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    'Autonomous quality validation',
                    'Immutable environment states',
                    'Verified, versioned artifacts',
                    'Instant, automated rollbacks'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 dark:bg-black/20 border border-primary/10 dark:border-white/5 group-hover:border-primary/30 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                      <span className="text-xs text-foreground dark:text-zinc-300 font-bold">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* The Core Protocol: Interactive Flow Overview */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 mb-48">
        <header className="text-center mb-24">
          <h2 className="text-4xl font-black mb-4">The Deployment Protocol</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Standard execution path for modern engineering organizations.</p>
        </header>

        <div className="relative">
          {/* Vertical Backbone Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-border/50 -translate-x-1/2" />
          
          <div className="space-y-24">
            {[
              { 
                icon: GitBranch, 
                title: 'Commit Integration', 
                desc: 'Every push triggers a decentralized event, packing code into an ephemeral workspace.',
                tag: 'PHASE_01'
              },
              { 
                icon: Shield, 
                title: 'Quality Barrier', 
                desc: 'Multi-layered validation gates ensure zero regressions reach the stable trunk.',
                tag: 'PHASE_02'
              },
              { 
                icon: Share2, 
                title: 'Artifact Emission', 
                desc: 'Tested code is emitted as an immutable image, ready for atomic propagation.',
                tag: 'PHASE_03'
              },
              { 
                icon: Network, 
                title: 'Global Delivery', 
                desc: 'Sophisticated shifting (Canary/Blue-Green) propagates changes to the user base.',
                tag: 'PHASE_04'
              }
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "relative flex flex-col md:flex-row items-center gap-8 md:gap-24",
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Visual Marker */}
                <div className="absolute left-8 md:left-1/2 top-6 w-4 h-4 rounded-full border-2 border-primary bg-background -translate-x-1/2 z-10 shadow-glow" />
                
                <div className="flex-1 space-y-4 md:text-right">
                  {index % 2 !== 0 && (
                    <div className="md:hidden lg:block space-y-4">
                      <span className="text-[10px] font-black mono text-primary tracking-[0.3em]">{step.tag}</span>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  )}
                  {index % 2 === 0 && (
                    <div className="space-y-4">
                      <span className="text-[10px] font-black mono text-primary tracking-[0.3em]">{step.tag}</span>
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  )}
                </div>

                <div className="w-16 h-16 rounded-2xl bg-card border border-white/5 flex items-center justify-center shadow-2xl z-10 relative">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Terminal CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="terminal-window rounded-3xl p-12 text-center overflow-hidden relative shadow-[0_0_100px_rgba(59,130,246,0.15)]"
        >
          <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/30" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          
          <div className="inline-flex items-center gap-2 mb-8 p-2 rounded-lg bg-white/5 border border-white/5">
            <div className="flex gap-1.5 px-2">
              <div className="w-2 h-2 rounded-full bg-red-500/50" />
              <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
              <div className="w-2 h-2 rounded-full bg-green-500/50" />
            </div>
            <span className="text-[10px] font-bold mono text-zinc-500 uppercase tracking-widest">system_upgrade_sequence</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Ready to Engineer<br />the Future?</h2>
          <p className="text-muted-foreground mb-12 max-w-lg mx-auto leading-relaxed">
            Transition from learning to execution. Join thousands of engineers in the industrial backbone.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/concepts">
              <Button size="lg" className="h-14 px-10 bg-primary text-white font-black group shadow-glow">
                Explore Modules
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/lab">
              <Button size="lg" variant="outline" className="h-14 px-10 border-white/10 hover:bg-white/5 text-zinc-300 font-bold group">
                Initialize Lab.sh
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}

// Internal Helper Icons
function BookOpen(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  )
}

function ShieldCheck(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
  )
}