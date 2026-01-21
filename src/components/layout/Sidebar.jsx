import { NavLink } from 'react-router-dom'
import {
  HomeIcon,
  UsersIcon,
  FolderIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon,
  ChevronLeftIcon,
  ViewColumnsIcon,
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Contacts', href: '/contacts', icon: UsersIcon },
  { name: 'Deals', href: '/deals', icon: FolderIcon },
  { name: 'Pipeline', href: '/pipeline', icon: ViewColumnsIcon },
  { name: 'Reports', href: '/reports', icon: ChartBarIcon },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
]

const Sidebar = ({ collapsed, onCollapse }) => {
  return (
    <aside
      className={`
        fixed left-0 top-0 z-40 h-screen
        bg-neutral-900 text-neutral-100
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-64'}
      `}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-neutral-800">
        {!collapsed && (
          <span className="text-xl font-bold text-primary-500">CRM</span>
        )}
        <button
          onClick={onCollapse}
          className="p-2 rounded-md hover:bg-neutral-800 transition-colors"
        >
          <ChevronLeftIcon
            className={`w-5 h-5 transition-transform ${collapsed ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2 rounded-lg
              transition-colors duration-150
              ${isActive
                ? 'bg-primary-500/10 text-primary-500'
                : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
              }
            `}
            title={collapsed ? item.name : undefined}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && (
              <span className="text-sm font-medium">{item.name}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User Section */}
      <div className="border-t border-neutral-800 p-4">
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-sm font-semibold text-white">
            JD
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-neutral-100 truncate">John Doe</p>
              <p className="text-xs text-neutral-400 truncate">john@example.com</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <button className="mt-3 w-full flex items-center gap-2 px-3 py-2 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors">
            <ArrowLeftOnRectangleIcon className="w-5 h-5" />
            Sign out
          </button>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
