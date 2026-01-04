import { Github, Twitter, Linkedin, Heart, Zap } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border bg-card/30 mt-48 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.02] pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-glow">
                <Zap className="h-6 w-6 text-white fill-current" />
              </div>
              <div>
                <h3 className="font-black text-xl tracking-[0.1em] uppercase">Cosmos<span className="text-primary">.io</span></h3>
                <p className="text-[10px] font-bold mono text-muted-foreground uppercase tracking-widest">Industrial Pipeline Visualizer</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm text-sm">
              A premium technical platform designed to demystify the automated lifecycle through high-fidelity simulations and engineering rigor.
            </p>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground border-b border-border pb-4">Backbone_Map</h4>
            <ul className="space-y-4">
              {['CI Fundamentals', 'Build Systems', 'Testing & Quality', 'Deployment Strategies'].map((item) => (
                <li key={item}>
                  <a href="/concepts" className="text-sm text-muted-foreground hover:text-primary transition-colors mono uppercase tracking-tighter">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground border-b border-border pb-4">Resources</h4>
            <ul className="space-y-4">
              {['Documentation', 'Industrial Lab', 'System Audit', 'Changelog'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors mono uppercase tracking-tighter">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6 text-[10px] font-black mono text-zinc-500 uppercase tracking-widest">
            <span>© {currentYear} Cosmos_Systems</span>
            <span className="hidden md:block w-[1px] h-4 bg-border" />
            <span className="flex items-center gap-2">
              <Heart className="h-3 w-3 text-red-500 fill-current" /> 
              Engineering Education
            </span>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[8px] font-black mono text-zinc-600 uppercase tracking-tighter">Availability</span>
              <span className="text-[10px] font-bold text-green-500 mono flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> 
                SYSTEMS_ONLINE
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
