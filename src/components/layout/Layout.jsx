import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import MobileSidebar from './MobileSidebar'
import useMobileMenu from '../../hooks/useMobileMenu'

const Layout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeItem, setActiveItem] = useState('Dashboard')
  const mobileMenu = useMobileMenu(1024)

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={mobileMenu.isOpen}
        onClose={mobileMenu.close}
        activeItem={activeItem}
        onNavigate={setActiveItem}
      />

      {/* Desktop Sidebar - hidden on mobile */}
      <div className="hidden lg:block">
        <Sidebar
          collapsed={sidebarCollapsed}
          onCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Topbar */}
      <Topbar
        sidebarCollapsed={sidebarCollapsed}
        onMobileMenuToggle={mobileMenu.toggle}
      />

      {/* Main Content */}
      <main
        className={`
          pt-16 min-h-screen
          transition-all duration-300
          ml-0
          ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
        `}
      >
        <div className="p-4 sm:p-6">
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout
