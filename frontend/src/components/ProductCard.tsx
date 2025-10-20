import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react'
import { Product } from '@/types'
import { useStore } from '@/store/useStore'

interface ProductCardProps {
  product: Product
  index: number
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const { addToCart } = useStore()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addToCart(product)
  }

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  return (
    <motion.div
      className="relative group cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      layout
    >
      <div className="relative bg-gradient-to-br from-luxe-800/50 to-luxe-900/50 glass-morphism rounded-2xl overflow-hidden luxury-shadow">
        <div className="relative aspect-square overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-gold-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          
          <motion.img
            src={product.image || `https://images.unsplash.com/photo-${1500000000000 + index}?w=400&h=400&fit=crop&crop=center`}
            alt={product.name}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            loading="lazy"
          />

          <div className="absolute top-4 left-4">
            <motion.span
              className="px-3 py-1 bg-gold-500 text-luxe-950 text-xs font-bold rounded-full"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              FEATURED
            </motion.span>
          </div>

          <div className="absolute top-4 right-4">
            <motion.button
              className={`p-2 rounded-full transition-all duration-300 ${
                isLiked 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              onClick={handleLike}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
            </motion.button>
          </div>

          <AnimatePresence>
            {isHovered && (
              <motion.div
                className="absolute inset-0 bg-luxe-950/60 flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.button
                  className="p-3 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-all duration-300"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Eye size={20} />
                </motion.button>

                <motion.button
                  className="p-3 bg-gold-500 text-luxe-950 rounded-full hover:bg-gold-400 transition-all duration-300 font-semibold"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={20} />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gold-400 text-sm font-medium uppercase tracking-wider">
              {product.category}
            </span>
            {product.rating && (
              <div className="flex items-center gap-1">
                <Star size={14} className="text-gold-400 fill-current" />
                <span className="text-gold-400 text-sm font-medium">{product.rating}</span>
                <span className="text-luxe-400 text-sm">({product.reviews})</span>
              </div>
            )}
          </div>

          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-gold-400 transition-colors duration-300">
            {product.name}
          </h3>

          <p className="text-luxe-300 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-2xl font-bold gradient-text">
                ${product.price.toLocaleString()}
              </span>
              {product.colors && product.colors.length > 0 && (
                <div className="flex gap-1 mt-2">
                  {product.colors.slice(0, 3).map((color, colorIndex) => (
                    <div
                      key={colorIndex}
                      className={`w-4 h-4 rounded-full border-2 border-white/30 ${
                        color === 'gold' ? 'bg-gold-400' :
                        color === 'black' ? 'bg-luxe-900' :
                        color === 'brown' ? 'bg-amber-800' :
                        color === 'silver' ? 'bg-gray-300' :
                        color === 'platinum' ? 'bg-gray-100' :
                        color === 'rose-gold' ? 'bg-rose-400' :
                        color === 'tan' ? 'bg-yellow-600' :
                        'bg-gray-400'
                      }`}
                    />
                  ))}
                  {product.colors.length > 3 && (
                    <span className="text-xs text-luxe-400 self-center ml-1">
                      +{product.colors.length - 3}
                    </span>
                  )}
                </div>
              )}
            </div>

            <motion.button
              className="px-6 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-luxe-950 font-semibold rounded-lg hover:from-gold-400 hover:to-gold-500 transition-all duration-300 luxury-shadow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard