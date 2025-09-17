import { Link, useLocation } from 'react-router-dom'
import { 
  X, 
  LayoutDashboard, 
  Building2, 
  Users, 
  Award, 
  BookOpen, 
  UserCog, 
  FileText 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Unit',
    href: '/unit',
    icon: Building2,
  },
  {
    title: 'Pegawai',
    href: '/pegawai',
    icon: Users,
  },
  {
    title: 'Kompetensi',
    href: '/kompetensi',
    icon: Award,
  },
  {
    title: 'Logbook',
    href: '/logbook',
    icon: BookOpen,
  },
  {
    title: 'User',
    href: '/user',
    icon: UserCog,
  },
  {
    title: 'Report',
    href: '/report',
    icon: FileText,
  },
]

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation()

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 lg:hidden">
        <h2 className="text-lg font-semibold">Menu</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(false)}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
      
      <nav className="flex-1 px-4 py-4">
        <ul className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.href)
            
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-black opacity-50" />
        </div>
      )}

      {/* Mobile sidebar */}
      <div
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out lg:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <SidebarContent />
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:block fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-card border-r border-border">
        <SidebarContent />
      </div>
    </>
  )
}

export default Sidebar