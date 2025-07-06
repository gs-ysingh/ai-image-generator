import React from 'react'
import { motion } from 'framer-motion'
import { SparklesIcon } from '@heroicons/react/24/outline'

const LoadingOverlay: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-gray-900/90 backdrop-blur-md border border-gray-700/50 rounded-2xl p-8 flex flex-col items-center space-y-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 text-purple-400"
        >
          <SparklesIcon />
        </motion.div>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-white mb-2">
            Processing...
          </h3>
          <p className="text-gray-400 text-sm">
            Please wait while we work on your request
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default LoadingOverlay
