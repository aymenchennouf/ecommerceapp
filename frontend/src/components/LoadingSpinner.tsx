import { motion } from 'framer-motion'

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-luxe-950 flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          className="relative w-16 h-16 mx-auto mb-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute inset-0 border-2 border-gold-400/20 rounded-full" />
          <div className="absolute inset-2 border-2 border-gold-500/40 rounded-full" />
          <div className="absolute inset-4 border-2 border-gold-600 rounded-full border-t-transparent" />
        </motion.div>
        
        <motion.h2
          className="text-2xl font-playfair gradient-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          LUXE
        </motion.h2>
        
        <motion.p
          className="text-luxe-400 text-sm mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Crafting luxury experiences...
        </motion.p>
      </div>
    </div>
  )
}

export default LoadingSpinner