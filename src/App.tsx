import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppDispatch, useAppSelector } from './hooks/redux'
import { setIsMobile } from './store/slices/uiSlice'
import Layout from './components/Layout/Layout'
import GenerationPanel from './components/Panels/GenerationPanel'
import EditPanel from './components/Panels/EditPanel'
import HistoryPanel from './components/Panels/HistoryPanel'
import LayersPanel from './components/Panels/LayersPanel'
import SettingsPanel from './components/Panels/SettingsPanel'
import Canvas from './components/Canvas/Canvas'
import LoadingOverlay from './components/UI/LoadingOverlay'

const App: React.FC = () => {
  const dispatch = useAppDispatch()
  const { activePanel, isLoading } = useAppSelector((state) => state.ui)

  // Handle responsive design
  useEffect(() => {
    const checkMobile = () => {
      dispatch(setIsMobile(window.innerWidth < 768))
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [dispatch])

  // Render active panel
  const renderActivePanel = () => {
    const panelComponents = {
      generate: GenerationPanel,
      edit: EditPanel,
      history: HistoryPanel,
      layers: LayersPanel,
      settings: SettingsPanel,
    }
    
    const PanelComponent = panelComponents[activePanel]
    
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activePanel}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.2 }}
          className="h-full"
        >
          <PanelComponent />
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <div className="h-screen w-screen bg-gray-900 text-white overflow-hidden">
      <Layout
        sidebar={renderActivePanel()}
        main={<Canvas />}
      />
      
      <AnimatePresence>
        {isLoading && <LoadingOverlay />}
      </AnimatePresence>
    </div>
  )
}

export default App
