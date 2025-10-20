import { useQuery } from '@apollo/client'
import { TrendingUp, DollarSign, Users, Package, BarChart3, PieChart } from 'lucide-react'
import { GET_PRODUCTS } from '../../graphql/queries'

const Analytics = () => {
  const { data: productsData } = useQuery(GET_PRODUCTS)
  const products = productsData?.products || []

  // Calculate analytics data
  const totalProducts = products.length
  const averagePrice = products.length > 0 ? 
    products.reduce((sum, p) => sum + p.price, 0) / products.length : 0
  const totalInventoryValue = products.reduce((sum, p) => sum + (p.price * p.stockQuantity), 0)
  const lowStockProducts = products.filter(p => p.stockQuantity < 10).length

  const analyticsCards = [
    {
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Orders This Month',
      value: '1,234',
      change: '+8.2%',
      changeType: 'positive',
      icon: Package,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Users',
      value: '856',
      change: '+15.3%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'Conversion Rate',
      value: '3.24%',
      change: '-2.1%',
      changeType: 'negative',
      icon: TrendingUp,
      color: 'bg-orange-500'
    }
  ]

  const categoryData = products.reduce((acc, product) => {
    const categoryName = product.category?.name || 'Unknown'
    acc[categoryName] = (acc[categoryName] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Analytics Dashboard 📊</h1>
            <p className="text-pink-100 text-lg">Insights and performance metrics for your store</p>
          </div>
          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold">Live Data</div>
              <div className="text-pink-200">Updated now</div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {analyticsCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                <p className={`text-sm mt-1 ${
                  card.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {card.change} from last month
                </p>
              </div>
              <div className={`${card.color} p-3 rounded-lg`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales Trend */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Sales Trend</h3>
            <BarChart3 className="w-5 h-5 text-gray-500" />
          </div>
          <div className="h-64 bg-gradient-to-t from-blue-50 to-white rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <TrendingUp className="w-16 h-16 mx-auto mb-2 opacity-50" />
              <p>Sales trend chart would be displayed here</p>
              <p className="text-sm">Integration with chart library needed</p>
            </div>
          </div>
        </div>

        {/* Product Categories */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Products by Category</h3>
            <PieChart className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            {Object.entries(categoryData).map(([category, count], index) => {
              const percentage = totalProducts > 0 ? (count / totalProducts * 100).toFixed(1) : 0
              const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500']
              return (
                <div key={category} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${colors[index % colors.length]}`}></div>
                    <span className="text-sm font-medium text-gray-900">{category}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{count} products</span>
                    <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Inventory Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Products</span>
              <span className="font-medium">{totalProducts}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Average Price</span>
              <span className="font-medium">${averagePrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Inventory Value</span>
              <span className="font-medium">${totalInventoryValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Low Stock Items</span>
              <span className={`font-medium ${lowStockProducts > 0 ? 'text-red-600' : 'text-green-600'}`}>
                {lowStockProducts}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing</h3>
          <div className="space-y-4">
            {products.slice(0, 3).map((product, index) => (
              <div key={product.id} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                        e.currentTarget.parentElement?.classList.add('text-lg')
                        if (e.currentTarget.parentElement) {
                          e.currentTarget.parentElement.innerHTML = '📷'
                        }
                      }}
                    />
                  ) : (
                    <div className="text-lg">📷</div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">{product.name}</div>
                  <div className="text-xs text-gray-500">${product.price}</div>
                </div>
                <div className="text-sm font-medium text-gray-900">#{index + 1}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <div className="font-medium text-blue-900">Export Sales Report</div>
              <div className="text-sm text-blue-600">Download monthly report</div>
            </button>
            <button className="w-full text-left px-4 py-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <div className="font-medium text-green-900">Inventory Alert</div>
              <div className="text-sm text-green-600">Set low stock notifications</div>
            </button>
            <button className="w-full text-left px-4 py-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <div className="font-medium text-purple-900">Customer Insights</div>
              <div className="text-sm text-purple-600">View detailed analytics</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics