import { Link, useLocation } from 'react-router-dom'
import { conceptCategories } from '../../data/concepts'
import { cn } from '../../lib/utils'

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const location = useLocation()

  // Hide sidebar on concept pages
  if (location.pathname.startsWith('/concepts')) {
    return null
  }

  // Hide on home page and lab page
  if (location.pathname === '/' || location.pathname === '/lab') {
    return null
  }

  return (
    <aside className={cn('w-64 border-r bg-muted/5 hidden lg:block sticky top-20 h-[calc(100vh-5rem)]', className)}>
      <div className="p-4">
        <h2 className="font-bold text-sm mb-4 text-foreground">Concept Categories</h2>
        <nav className="space-y-1">
          {conceptCategories.map((category, index) => (
            <Link
              key={category}
              to={`/concepts#${category.toLowerCase().replace(/ /g, '-')}`}
              className="block px-3 py-2 text-xs rounded-lg hover:bg-accent hover:text-accent-foreground transition-all font-medium"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {category}
            </Link>
          ))}
        </nav>

        <div className="mt-6 pt-6 border-t">
          <div className="rounded-lg bg-primary/5 p-3">
            <h3 className="font-semibold mb-1.5 text-xs">Quick Tip</h3>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Click on any concept card to dive deeper into the topic with visualizations and examples.
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
