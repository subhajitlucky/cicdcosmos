import { Link, useLocation } from 'react-router-dom'
import { Moon, Sun, Zap, Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../../context/ThemeContext'
import { Button } from '../ui/Button'
import { useState } from 'react'

export function Navbar() {
  const { toggleTheme } = useTheme()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { path: '/', label: 'ORCHESTRATOR', id: '01' },
    { path: '/concepts', label: 'BACKBONE', id: '02' },
    { path: '/lab', label: 'INDUSTRIAL_LAB', id: '03' }
  ]

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto h-full px-6 md:px-12 flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-4 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-glow group-hover:scale-105 transition-all duration-500">
                <Zap className="h-5 w-5 text-white fill-current" />
              </div>
              <div className="absolute -inset-1 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-sm tracking-[0.2em] text-foreground uppercase">
                Cosmos<span className="text-primary">.io</span>
              </span>
              <span className="text-[8px] font-bold mono text-muted-foreground uppercase tracking-tighter">System_Status: Optimal</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group relative flex items-center gap-2"
                >
                  <span className="text-[10px] font-black mono text-primary/40 group-hover:text-primary transition-colors">{item.id}</span>
                  <span className={cn(
                    'text-[11px] font-black tracking-widest transition-all duration-300',
                    isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                  )}>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div 
                      layoutId="nav-active"
                      className="absolute -bottom-6 left-0 right-0 h-0.5 bg-primary shadow-glow" 
                    />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-[9px] font-black mono text-zinc-500 uppercase">Version</span>
              <span className="text-[10px] font-bold text-foreground">v2.4.0-prod</span>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/20"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[85vw] max-w-80 bg-background border-l shadow-2xl overflow-y-auto">
            <div className="p-4 space-y-1 pt-20">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block px-4 py-3 rounded-lg text-xs font-medium transition-all',
                    location.pathname === item.path 
                      ? 'bg-primary text-white shadow-glow-sm' 
                      : 'text-muted-foreground hover:bg-muted/50'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ')
}
