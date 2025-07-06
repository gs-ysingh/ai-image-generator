import React from 'react'
import { useSelector } from 'react-redux'
import { ClockIcon, TrashIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { RootState } from '../../store/store'
import { motion } from 'framer-motion'
import Button from '../UI/Button'

const HistoryPanel: React.FC = () => {
  const { generations, history } = useSelector((state: RootState) => state.aiGeneration)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <ClockIcon className="w-6 h-6 text-yellow-400" />
        <h2 className="text-xl font-bold text-white">History</h2>
      </div>

      {generations.length === 0 ? (
        <div className="text-gray-400 text-center py-12">
          <ClockIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No generations yet</p>
          <p className="text-sm mt-2">Your generated images will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {generations.map((generation) => (
            <motion.div
              key={generation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50"
            >
              <div className="aspect-square rounded-lg overflow-hidden mb-3">
                <img
                  src={generation.url}
                  alt={generation.prompt}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="space-y-2">
                <p className="text-sm text-gray-300 line-clamp-2">
                  {generation.prompt}
                </p>
                
                <div className="text-xs text-gray-400">
                  {generation.metadata.dimensions.width} × {generation.metadata.dimensions.height} • {generation.metadata.style}
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="flex-1"
                  >
                    <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-red-400 hover:text-red-300"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default HistoryPanel
