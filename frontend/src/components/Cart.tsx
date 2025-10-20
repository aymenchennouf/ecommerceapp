import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react'
import { useStore } from '@/store/useStore'

const Cart = () => {
  const { 
    cart, 
    isCartOpen, 
    toggleCart, 
    updateQuantity, 
    removeFromCart 
  } = useStore()

  const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleCheckout = () => {
    console.log('Proceeding to checkout...')
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          />
          
          <motion.div
            className="fixed right-0 top-0 h-full w-full max-w-md bg-luxe-900 z-50 luxury-shadow"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-luxe-700">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-6 h-6 text-gold-400" />
                  <h2 className="text-xl font-semibold text-white">Shopping Cart</h2>
                  {itemCount > 0 && (
                    <span className="bg-gold-500 text-luxe-950 text-sm font-bold px-2 py-1 rounded-full">
                      {itemCount}
                    </span>
                  )}
                </div>
                
                <motion.button
                  className="p-2 text-luxe-400 hover:text-white transition-colors duration-200"
                  onClick={toggleCart}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto">
                <AnimatePresence mode="popLayout">
                  {cart.length === 0 ? (
                    <motion.div
                      className="flex flex-col items-center justify-center h-full p-8 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <div className="w-20 h-20 bg-luxe-800 rounded-full flex items-center justify-center mb-4">
                        <ShoppingBag className="w-8 h-8 text-luxe-600" />
                      </div>
                      <h3 className="text-lg font-medium text-white mb-2">Your cart is empty</h3>
                      <p className="text-luxe-400 text-sm">Start adding some premium items to your collection</p>
                    </motion.div>
                  ) : (
                    <div className="p-6 space-y-4">
                      {cart.map((item, index) => (
                        <motion.div
                          key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                          className="flex gap-4 bg-luxe-800/50 rounded-lg p-4"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ delay: index * 0.1 }}
                          layout
                        >
                          <div className="relative w-20 h-20 bg-luxe-700 rounded-lg overflow-hidden">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = `https://images.unsplash.com/photo-${1500000000000 + index}?w=100&h=100&fit=crop&crop=center`
                              }}
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-white font-medium mb-1 truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-luxe-400 text-sm mb-2">
                              ${item.product.price.toLocaleString()}
                            </p>
                            
                            {(item.selectedColor || item.selectedSize) && (
                              <div className="flex gap-2 text-xs text-luxe-400 mb-2">
                                {item.selectedColor && (
                                  <span>Color: {item.selectedColor}</span>
                                )}
                                {item.selectedSize && (
                                  <span>Size: {item.selectedSize}</span>
                                )}
                              </div>
                            )}

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <motion.button
                                  className="w-8 h-8 bg-luxe-700 hover:bg-luxe-600 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  <Minus size={14} />
                                </motion.button>
                                
                                <span className="w-8 text-center text-white font-medium">
                                  {item.quantity}
                                </span>
                                
                                <motion.button
                                  className="w-8 h-8 bg-luxe-700 hover:bg-luxe-600 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                >
                                  <Plus size={14} />
                                </motion.button>
                              </div>

                              <motion.button
                                className="text-red-400 hover:text-red-300 transition-colors duration-200"
                                onClick={() => removeFromCart(item.product.id)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <X size={16} />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {cart.length > 0 && (
                <motion.div
                  className="border-t border-luxe-700 p-6 space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-luxe-300">Subtotal</span>
                    <span className="text-white font-semibold">${total.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-luxe-300">Shipping</span>
                    <span className="text-green-400 font-medium">Free</span>
                  </div>
                  
                  <div className="border-t border-luxe-700 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-semibold text-white">Total</span>
                      <span className="text-xl font-bold gradient-text">${total.toLocaleString()}</span>
                    </div>
                    
                    <motion.button
                      className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-luxe-950 font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:from-gold-400 hover:to-gold-500 transition-all duration-300 luxury-shadow"
                      onClick={handleCheckout}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <CreditCard size={20} />
                      Proceed to Checkout
                    </motion.button>
                    
                    <p className="text-xs text-luxe-400 text-center mt-3">
                      Secure checkout powered by industry-leading encryption
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Cart