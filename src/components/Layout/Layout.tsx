import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { 
  Bars3Icon, 
  XMarkIcon,
  SparklesIcon,
  PencilIcon,
  ClockIcon,
  Squares2X2Icon,
  CogIcon,
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon
} from '@heroicons/react/24/outline'
import { RootState } from '../../store/store'
import { toggleSidebar, setActivePanel, toggleFullscreen } from '../../store/slices/uiSlice'
import { UIState } from '../../store/slices/uiSlice'

interface LayoutProps {
  sidebar: React.ReactNode
  main: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ sidebar, main }) => {
  const dispatch = useDispatch()
  const { isSidebarOpen, activePanel, isFullscreen, isMobile } = useSelector((state: RootState) => state.ui)

  const panelItems = [
    { id: 'generate' as const, icon: SparklesIcon, label: 'Generate', color: 'text-purple-400' },
    { id: 'edit' as const, icon: PencilIcon, label: 'Edit', color: 'text-blue-400' },
    { id: 'layers' as const, icon: Squares2X2Icon, label: 'Layers', color: 'text-green-400' },
    { id: 'history' as const, icon: ClockIcon, label: 'History', color: 'text-yellow-400' },
    { id: 'settings' as const, icon: CogIcon, label: 'Settings', color: 'text-gray-400' },
  ]

  const handlePanelChange = (panelId: UIState['activePanel']) => {
    dispatch(setActivePanel(panelId))
    if (isMobile && !isSidebarOpen) {
      dispatch(toggleSidebar())
    }
  }

  return (
    <div className={`flex h-full ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}>
      {/* Top Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 h-16 bg-gray-900/90 backdrop-blur-md border-b border-gray-700/50 flex items-center px-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          {isSidebarOpen ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3Icon className="w-6 h-6" />
          )}
        </button>

        <div className="flex-1 flex justify-center">
          <div className="flex items-center space-x-1 bg-gray-800/50 rounded-xl p-1">
            {panelItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handlePanelChange(item.id)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200
                  ${activePanel === item.id 
                    ? 'bg-gray-700 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                  }
                `}
              >
                <item.icon className={`w-5 h-5 ${activePanel === item.id ? item.color : ''}`} />
                {!isMobile && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => dispatch(toggleFullscreen())}
          className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          {isFullscreen ? (
            <ArrowsPointingInIcon className="w-6 h-6" />
          ) : (
            <ArrowsPointingOutIcon className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -320 }}
        animate={{ 
          x: isSidebarOpen ? 0 : -320,
          width: isMobile ? '100vw' : 320
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed left-0 top-16 bottom-0 z-30 bg-gray-900/95 backdrop-blur-md border-r border-gray-700/50 overflow-hidden"
      >
        <div className="h-full overflow-y-auto">
          {sidebar}
        </div>
      </motion.div>

      {/* Main Content */}
      <div 
        className={`
          flex-1 pt-16 transition-all duration-300
          ${isSidebarOpen && !isMobile ? 'ml-80' : 'ml-0'}
        `}
      >
        {main}
      </div>

      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-20"
          onClick={() => dispatch(toggleSidebar())}
        />
      )}
    </div>
  )
}

export default Layout
