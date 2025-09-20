import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  GitBranch, 
  BarChart3, 
  ShoppingBag, 
  Settings, 
  Bell,
  User,
  Menu,
  X
} from 'lucide-react'

const Layout = ({ children, user }) => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Workflow Builder', href: '/builder', icon: GitBranch },
    { name: 'Performance', href: '/performance', icon: BarChart3 },
    { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
  ]

  return (
    <div className="min-h-screen bg-app-bg">
      {/* Header */}
      <header className="bg-app-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-2xl font-bold text-app-primary">
                  FlowPilotAI
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-app-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-app-primary bg-blue-50'
                        : 'text-app-text hover:text-app-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-app-text hover:text-app-primary rounded-app-md hover:bg-gray-50">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-app-text hover:text-app-primary rounded-app-md hover:bg-gray-50">
                <Settings className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-app-primary rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-app-text hidden sm:block">
                  {user?.email || 'User'}
                </span>
              </div>

              {/* Mobile menu button */}
              <button
                className="md:hidden p-2 text-app-text hover:text-app-primary rounded-app-md"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-app-surface border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-app-md text-base font-medium ${
                      isActive
                        ? 'text-app-primary bg-blue-50'
                        : 'text-app-text hover:text-app-primary hover:bg-gray-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}

export default Layout