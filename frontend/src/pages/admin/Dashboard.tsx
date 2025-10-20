import React from 'react'
import { useQuery } from '@apollo/client'
import { BarChart3, Users, Package, ShoppingCart, TrendingUp, Eye, ArrowUpRight, ArrowDownRight, DollarSign, Activity } from 'lucide-react'
import { GET_PRODUCTS, GET_ADMIN_STATS } from '../../graphql/queries'

const Dashboard = () => {
  const { data: productsData } = useQuery(GET_PRODUCTS)
  const { data: adminData, loading: adminLoading, error: adminError } = useQuery(GET_ADMIN_STATS, {
    fetchPolicy: 'no-cache', // Force fresh request
    errorPolicy: 'all'
  })
  
  // Log any errors for debugging
  if (adminError) {
    console.error('Admin Stats Error:', adminError)
  }
  
  // Log loading states and data for debugging
  console.log('Admin loading:', adminLoading, 'Admin data:', adminData, 'Admin error:', adminError)
  
  // Test direct fetch for debugging
  const testFetch = async () => {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: 'query { adminStats { totalProducts totalOrders totalUsers totalRevenue } }'
        })
      })
      const result = await response.json()
      console.log('Direct fetch result:', result)
    } catch (error) {
      console.error('Direct fetch error:', error)
    }
  }
  
  // Run test fetch once
  React.useEffect(() => {
    console.log('Dashboard component mounted!')
    testFetch()
  }, [])
  
  const stats = [
    {
      title: 'Total Products',
      value: adminLoading ? '...' : (adminData?.adminStats?.totalProducts || 0),
      icon: Package,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      change: '+12%',
      changeType: 'positive',
      description: 'Active products'
    },
    {
      title: 'Total Orders',
      value: adminLoading ? '...' : (adminData?.adminStats?.totalOrders || 0),
      icon: ShoppingCart,
      gradient: 'from-emerald-500 to-emerald-600',
      bgGradient: 'from-emerald-50 to-emerald-100',
      change: '+23%',
      changeType: 'positive',
      description: 'This month'
    },
    {
      title: 'Total Users',
      value: adminLoading ? '...' : (adminData?.adminStats?.totalUsers || 0),
      icon: Users,
      gradient: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-50 to-purple-100',
      change: '+18%',
      changeType: 'positive',
      description: 'Registered users'
    },
    {
      title: 'Revenue',
      value: adminLoading ? '...' : `$${(adminData?.adminStats?.totalRevenue || 0).toLocaleString()}`,
      icon: DollarSign,
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
      change: '+15%',
      changeType: 'positive',
      description: 'Total earnings'
    }
  ]

  const recentProducts = productsData?.products?.slice(0, 5) || []

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, Admin! 👋</h1>
            <p className="text-blue-100 text-lg">Here's what's happening with your store today</p>
            {adminError && (
              <p className="text-red-200 text-sm mt-2">⚠️ Error loading admin data: {adminError.message}</p>
            )}
          </div>
          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-right">
              <div className="text-3xl font-bold">{new Date().getDate()}</div>
              <div className="text-blue-200">{new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="group relative">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} rounded-2xl opacity-50 group-hover:opacity-70 transition-opacity`}></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.gradient} shadow-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                    stat.changeType === 'positive' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {stat.changeType === 'positive' ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Tables Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Sales Overview</h3>
              <p className="text-gray-500 text-sm">Monthly performance</p>
            </div>
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">Live Data</span>
            </div>
          </div>
          <div className="h-80 bg-gradient-to-t from-blue-50 via-white to-purple-50 rounded-xl flex items-center justify-center border border-gray-100">
            <div className="text-center text-gray-500">
              <BarChart3 className="w-20 h-20 mx-auto mb-4 text-blue-300" />
              <p className="text-lg font-medium">Chart visualization</p>
              <p className="text-sm">Integration with chart library needed</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
              <p className="text-gray-500 text-sm">Latest transactions</p>
            </div>
            <button className="bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1 rounded-lg text-sm font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {adminLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-500 mt-2">Loading orders...</p>
              </div>
            ) : (
              (adminData?.adminStats?.recentOrders || []).map((order) => (
                <div key={order.id} className="group flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                      <ShoppingCart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">#{order.id.slice(-8)}</p>
                      <p className="text-sm text-gray-500">{order.user.firstName} {order.user.lastName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${order.total.toFixed(2)}</p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-lg text-xs font-medium ${
                      order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                      order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'PROCESSING' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Recent Products</h3>
            <p className="text-gray-500 text-sm">Latest additions to your inventory</p>
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg hover:shadow-xl">
            Manage Products
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl flex items-center justify-center shadow-sm overflow-hidden">
                        {product.image ? (
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none'
                              e.currentTarget.parentElement?.classList.add('text-2xl')
                              if (e.currentTarget.parentElement) {
                                e.currentTarget.parentElement.innerHTML = '📷'
                              }
                            }}
                          />
                        ) : (
                          <div className="text-2xl">📷</div>
                        )}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-semibold text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">ID: {product.id.slice(-8)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-medium bg-blue-100 text-blue-700">
                      {product.category?.name}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900">${product.price}</div>
                    {product.originalPrice && (
                      <div className="text-xs text-gray-500 line-through">${product.originalPrice}</div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-xl text-xs font-medium ${
                      product.stockQuantity > 50 ? 'bg-green-100 text-green-700' : 
                      product.stockQuantity > 10 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {product.stockQuantity} units
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard