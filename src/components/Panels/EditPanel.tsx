import React from 'react'
import { PencilIcon } from '@heroicons/react/24/outline'

const EditPanel: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <PencilIcon className="w-6 h-6 text-blue-400" />
        <h2 className="text-xl font-bold text-white">Edit Tools</h2>
      </div>
      
      <div className="text-gray-400 text-center py-12">
        <p>Advanced editing tools coming soon...</p>
        <p className="text-sm mt-2">Canvas-based editing, filters, and more!</p>
      </div>
    </div>
  )
}

export default EditPanel
