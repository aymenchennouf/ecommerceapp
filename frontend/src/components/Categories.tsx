import { ArrowRight } from 'lucide-react'

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Smartphones',
      icon: '📱',
      description: 'Latest flagship phones',
      productCount: 150,
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      name: 'Laptops',
      icon: '💻',
      description: 'Gaming & productivity',
      productCount: 89,
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      id: 3,
      name: 'Tablets',
      icon: '📱',
      description: 'iPads & Android tablets',
      productCount: 45,
      gradient: 'from-green-500 to-teal-600'
    },
    {
      id: 4,
      name: 'Audio',
      icon: '🎧',
      description: 'Headphones & speakers',
      productCount: 120,
      gradient: 'from-orange-500 to-red-600'
    },
    {
      id: 5,
      name: 'Gaming',
      icon: '🎮',
      description: 'Consoles & accessories',
      productCount: 75,
      gradient: 'from-indigo-500 to-blue-600'
    },
    {
      id: 6,
      name: 'Accessories',
      icon: '⌚',
      description: 'Cases, chargers & more',
      productCount: 200,
      gradient: 'from-pink-500 to-rose-600'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find exactly what you're looking for in our organized product categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.gradient} p-8 h-64 flex flex-col justify-between transform group-hover:scale-105 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full transform translate-x-16 -translate-y-16"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full transform -translate-x-12 translate-y-12"></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-6xl mb-4">{category.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-white/80 text-sm mb-2">
                      {category.description}
                    </p>
                    <p className="text-white/60 text-xs">
                      {category.productCount} products
                    </p>
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="relative z-10 self-end">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-300">
                    <ArrowRight size={20} className="text-white group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Offers Banner */}
        <div 
          className="mt-20 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-center"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Special Holiday Deals
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              Up to 50% off on selected items. Limited time offer!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 group">
                <span>Shop Deals</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-gray-400 hover:border-gray-300 text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200">
                View All Categories
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Categories