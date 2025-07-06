import React from 'react'
import { Squares2X2Icon } from '@heroicons/react/24/outline'

const LayersPanel: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <Squares2X2Icon className="w-6 h-6 text-green-400" />
        <h2 className="text-xl font-bold text-white">Layers</h2>
      </div>
      
      <div className="text-gray-400 text-center py-12">
        <p>Layer management coming soon...</p>
        <p className="text-sm mt-2">Organize and edit multiple layers!</p>
      </div>
    </div>
  )
}

export default LayersPanel
