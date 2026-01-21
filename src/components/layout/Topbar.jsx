import { useState } from 'react'
import {
  MagnifyingGlassIcon,
  BellIcon,
  ChevronDownIcon,
  Cog6ToothIcon,
  UserCircleIcon,
  ArrowLeftOnRectangleIcon,
  SunIcon,
  MoonIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline'
import { useTheme } from '../../context/ThemeContext'

const Topbar = ({ sidebarCollapsed, onMobileMenuToggle }) => {
  const { theme, toggleTheme } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const notifications = [
    { id: 1, text: 'New deal assigned to you', time: '5 min ago', unread: true },
    { id: 2, text: 'Contact "Acme Inc" updated', time: '1 hour ago', unread: true },
    { id: 3, text: 'Weekly report is ready', time: '2 hours ago', unread: false },
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <header
      className={`
        fixed top-0 right-0 z-30 h-16
        bg-white dark:bg-neutral-900
        border-b border-neutral-200 dark:border-neutral-800
        transition-all duration-300
        left-0
        ${sidebarCollapsed ? 'lg:left-16' : 'lg:left-64'}
      `}
    >
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        {/* Mobile menu button */}
        <button
          onClick={onMobileMenuToggle}
          className="
            lg:hidden
            p-2 -ml-2 mr-2 rounded-lg
            text-neutral-600 dark:text-neutral-400
            hover:bg-neutral-100 dark:hover:bg-neutral-800
            transition-colors duration-150
          "
        >
          <Bars3Icon className="w-6 h-6" />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search contacts, deals, reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
                w-full pl-10 pr-4 py-2 rounded-lg text-sm
                bg-neutral-100 dark:bg-neutral-800
                border border-transparent
                text-neutral-900 dark:text-neutral-100
                placeholder-neutral-400 dark:placeholder-neutral-500
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                transition-colors duration-150
              "
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="
              p-2 rounded-lg
              text-neutral-600 dark:text-neutral-400
              hover:bg-neutral-100 dark:hover:bg-neutral-800
              transition-colors duration-150
            "
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <SunIcon className="w-5 h-5" />
            ) : (
              <MoonIcon className="w-5 h-5" />
            )}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications)
                setShowUserMenu(false)
              }}
              className="
                relative p-2 rounded-lg
                text-neutral-600 dark:text-neutral-400
                hover:bg-neutral-100 dark:hover:bg-neutral-800
                transition-colors duration-150
              "
            >
              <BellIcon className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="
                absolute right-0 mt-2 w-80
                bg-white dark:bg-neutral-800
                border border-neutral-200 dark:border-neutral-700
                rounded-xl shadow-lg
                overflow-hidden
              ">
                <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-700">
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                    Notifications
                  </h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`
                        px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-700
                        cursor-pointer transition-colors
                        ${notification.unread ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}
                      `}
                    >
                      <p className="text-sm text-neutral-900 dark:text-neutral-100">
                        {notification.text}
                      </p>
                      <p className="text-xs text-neutral-500 mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-3 border-t border-neutral-200 dark:border-neutral-700">
                  <button className="text-sm text-primary-500 hover:text-primary-600 font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowUserMenu(!showUserMenu)
                setShowNotifications(false)
              }}
              className="
                flex items-center gap-2 p-2 rounded-lg
                hover:bg-neutral-100 dark:hover:bg-neutral-800
                transition-colors duration-150
              "
            >
              <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-sm font-semibold text-white">
                JD
              </div>
              <ChevronDownIcon className="w-4 h-4 text-neutral-500" />
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="
                absolute right-0 mt-2 w-56
                bg-white dark:bg-neutral-800
                border border-neutral-200 dark:border-neutral-700
                rounded-xl shadow-lg
                overflow-hidden
              ">
                <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-700">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                    John Doe
                  </p>
                  <p className="text-xs text-neutral-500">john@example.com</p>
                </div>
                <div className="py-1">
                  <a
                    href="/profile"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700"
                  >
                    <UserCircleIcon className="w-5 h-5" />
                    Your Profile
                  </a>
                  <a
                    href="/settings"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700"
                  >
                    <Cog6ToothIcon className="w-5 h-5" />
                    Settings
                  </a>
                </div>
                <div className="border-t border-neutral-200 dark:border-neutral-700 py-1">
                  <button className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-neutral-100 dark:hover:bg-neutral-700">
                    <ArrowLeftOnRectangleIcon className="w-5 h-5" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar
