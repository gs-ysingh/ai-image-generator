import React from 'react'
import { CogIcon } from '@heroicons/react/24/outline'

const SettingsPanel: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <CogIcon className="w-6 h-6 text-gray-400" />
        <h2 className="text-xl font-bold text-white">Settings</h2>
      </div>
      
      <div className="text-gray-400 text-center py-12">
        <p>Settings panel coming soon...</p>
        <p className="text-sm mt-2">Customize your experience!</p>
      </div>
    </div>
  )
}

export default SettingsPanel
