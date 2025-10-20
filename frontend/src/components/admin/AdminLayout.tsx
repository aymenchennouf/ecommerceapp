import { useState, ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings, 
  Menu, 
  X,
  LogOut,
  Home,
  Bell,
  Search
} from 'lucide-react'

interface AdminLayoutProps {
  children: ReactNode
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, color: 'text-blue-600' },
    { name: 'Products', href: '/admin/products', icon: Package, color: 'text-emerald-600' },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart, color: 'text-orange-600' },
    { name: 'Users', href: '/admin/users', icon: Users, color: 'text-purple-600' },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3, color: 'text-pink-600' },
    { name: 'Settings', href: '/admin/settings', icon: Settings, color: 'text-gray-600' },
  ]

  const isActive = (href: string) => {
    if (href === '/admin') {
      return location.pathname === '/admin'
    }
    return location.pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/95 backdrop-blur-xl border-r border-gray-200/50 shadow-2xl transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-all duration-300 ease-out lg:translate-x-0`}>
        
        {/* Logo Section */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-gray-200/50 bg-gradient-to-r from-blue-600 to-purple-600">
          <Link to="/" className="text-xl font-bold text-white flex items-center space-x-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <span>TechStore</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="px-4 py-8 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                isActive(item.href)
                  ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-md border border-blue-100'
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:shadow-sm'
              }`}
              onClick={() => setSidebarOpen(false)}
            >
              <div className={`p-2 rounded-lg mr-3 transition-colors ${
                isActive(item.href) 
                  ? 'bg-blue-100' 
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <item.icon className={`w-5 h-5 ${isActive(item.href) ? 'text-blue-600' : item.color}`} />
              </div>
              {item.name}
              {isActive(item.href) && (
                <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
              )}
            </Link>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 w-full p-6 border-t border-gray-200/50 bg-gradient-to-r from-gray-50 to-white">
          <Link
            to="/"
            className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-200 mb-3 border border-transparent hover:border-gray-200"
          >
            <div className="p-2 rounded-lg mr-3 bg-gray-100">
              <Home className="w-5 h-5 text-gray-600" />
            </div>
            Back to Store
          </Link>
          <button className="flex items-center px-4 py-3 text-sm font-medium text-red-700 rounded-xl hover:bg-red-50 hover:shadow-sm transition-all duration-200 w-full border border-transparent hover:border-red-200">
            <div className="p-2 rounded-lg mr-3 bg-red-100">
              <LogOut className="w-5 h-5 text-red-600" />
            </div>
            Sign Out
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col min-h-screen lg:ml-72">
        {/* Top bar */}
        <div className="fixed top-0 right-0 left-0 lg:left-72 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm">
          <div className="flex items-center justify-between h-20 px-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              {/* Search */}
              <div className="hidden md:flex items-center bg-gray-100/80 rounded-xl px-4 py-2 w-96">
                <Search className="w-5 h-5 text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="Search products, orders, customers..."
                  className="bg-transparent outline-none text-sm flex-1 text-gray-700 placeholder-gray-500"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Notifications */}
              <button className="relative p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors">
                <Bell className="w-6 h-6" />
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">3</span>
                </div>
              </button>
              
              {/* Admin Profile */}
              <div className="flex items-center space-x-3">
                <div className="text-right hidden sm:block">
                  <div className="text-sm font-medium text-gray-900">Admin User</div>
                  <div className="text-xs text-gray-500">admin@techstore.com</div>
                </div>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm font-bold">A</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 pt-20 p-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout