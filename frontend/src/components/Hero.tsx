import { Link } from 'react-router-dom'
import { ArrowRight, Star, Truck, Shield, Headphones } from 'lucide-react'

const Hero = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div 
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-2 mb-6"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <Star size={16} className="fill-current" />
              <span className="text-sm font-medium">Trusted by 50,000+ customers</span>
            </div>

            <h1 
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Latest Tech at
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Unbeatable Prices
              </span>
            </h1>

            <p 
              className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Discover the newest smartphones, laptops, and accessories. Premium quality, competitive prices, fast delivery.
            </p>

            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <Link to="/product/1" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group">
                <span>Shop Now</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button className="border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold px-8 py-4 rounded-lg transition-all duration-200">
                View Deals
              </button>
            </div>

            {/* Features */}
            <div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-6"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Truck size={20} className="text-green-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Free Shipping</div>
                  <div className="text-sm text-gray-600">On orders over $99</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Shield size={20} className="text-blue-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">2 Year Warranty</div>
                  <div className="text-sm text-gray-600">On all products</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Headphones size={20} className="text-purple-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">24/7 Support</div>
                  <div className="text-sm text-gray-600">Expert assistance</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Product Showcase */}
          <div className="relative" data-aos="fade-left" data-aos-delay="300">
            {/* Main Product Image */}
            <div className="relative z-10">
              <Link to="/product/1" className="block">
                <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                    <div className="text-6xl">📱</div>
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="font-bold text-lg">iPhone 15 Pro</h3>
                    <p className="text-gray-600">Starting at $999</p>
                    <div className="flex justify-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Floating Cards */}
            <Link 
              to="/product/2"
              className="absolute top-0 right-0 bg-white rounded-lg shadow-lg p-4 transform translate-x-4 -translate-y-4 hover:scale-105 transition-transform duration-200 cursor-pointer"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <div className="text-2xl mb-2">💻</div>
              <div className="text-sm font-semibold">MacBook Pro</div>
              <div className="text-xs text-gray-600">From $1,999</div>
            </Link>

            <Link 
              to="/product/6"
              className="absolute bottom-0 left-0 bg-white rounded-lg shadow-lg p-4 transform -translate-x-4 translate-y-4 hover:scale-105 transition-transform duration-200 cursor-pointer"
              data-aos="zoom-in"
              data-aos-delay="700"
            >
              <div className="text-2xl mb-2">🎧</div>
              <div className="text-sm font-semibold">AirPods Pro</div>
              <div className="text-xs text-gray-600">$249</div>
            </Link>

            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl -z-10 scale-150"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero