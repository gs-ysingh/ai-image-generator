import React, { useRef, useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Stage, Layer, Image as KonvaImage, Rect } from 'react-konva'
import { RootState } from '../../store/store'
import { setCanvasDimensions, setZoom, setPan } from '../../store/slices/canvasSlice'
import CanvasToolbar from './CanvasToolbar'
import { motion } from 'framer-motion'

const Canvas: React.FC = () => {
  const dispatch = useDispatch()
  const stageRef = useRef<any>(null)
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 })
  
  const { dimensions, zoom, panX, panY } = useSelector((state: RootState) => state.canvas)
  const { generations } = useSelector((state: RootState) => state.aiGeneration)
  
  const [images, setImages] = useState<HTMLImageElement[]>([])

  // Handle window resize
  useEffect(() => {
    const updateSize = () => {
      const container = stageRef.current?.container()
      if (container) {
        const rect = container.getBoundingClientRect()
        setStageSize({
          width: rect.width,
          height: rect.height,
        })
      }
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  // Load generated images
  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = []
      
      for (const generation of generations.slice(0, 1)) { // Load only the latest image
        const img = new window.Image()
        img.crossOrigin = 'anonymous'
        img.src = generation.url
        
        await new Promise((resolve) => {
          img.onload = resolve
        })
        
        loadedImages.push(img)
      }
      
      setImages(loadedImages)
    }

    if (generations.length > 0) {
      loadImages()
    }
  }, [generations])

  const handleWheel = (e: any) => {
    e.evt.preventDefault()
    
    const scaleBy = 1.05
    const stage = e.target.getStage()
    const oldScale = stage.scaleX()
    const pointer = stage.getPointerPosition()

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    }

    const newScale = e.evt.deltaY > 0 ? oldScale * scaleBy : oldScale / scaleBy
    const clampedScale = Math.max(0.1, Math.min(5, newScale))

    dispatch(setZoom(clampedScale))

    const newPos = {
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    }

    dispatch(setPan(newPos))
  }

  const handleDragEnd = (e: any) => {
    dispatch(setPan({
      x: e.target.x(),
      y: e.target.y(),
    }))
  }

  return (
    <div className="relative w-full h-full bg-gray-900 overflow-hidden">
      <CanvasToolbar />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full h-full"
        style={{ cursor: 'grab' }}
      >
        <Stage
          ref={stageRef}
          width={stageSize.width}
          height={stageSize.height}
          scaleX={zoom}
          scaleY={zoom}
          x={panX}
          y={panY}
          onWheel={handleWheel}
          onDragEnd={handleDragEnd}
          draggable
        >
          <Layer>
            {/* Canvas background */}
            <Rect
              x={0}
              y={0}
              width={dimensions.width}
              height={dimensions.height}
              fill="#ffffff"
              stroke="#e5e7eb"
              strokeWidth={2}
              shadowColor="rgba(0, 0, 0, 0.3)"
              shadowBlur={10}
              shadowOffset={{ x: 0, y: 5 }}
            />
            
            {/* Generated images */}
            {images.map((image, index) => (
              <KonvaImage
                key={index}
                x={0}
                y={0}
                image={image}
                width={dimensions.width}
                height={dimensions.height}
                draggable
              />
            ))}
          </Layer>
        </Stage>
      </motion.div>

      {/* Canvas Info Overlay */}
      <div className="absolute bottom-4 left-4 bg-gray-900/90 backdrop-blur-md rounded-lg px-3 py-2 text-sm text-gray-300 border border-gray-700/50">
        <div className="flex items-center space-x-4">
          <span>Zoom: {Math.round(zoom * 100)}%</span>
          <span>•</span>
          <span>{dimensions.width} × {dimensions.height}</span>
        </div>
      </div>

      {/* Empty State */}
      {generations.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-gray-500"
          >
            <div className="w-24 h-24 mx-auto mb-4 border-2 border-dashed border-gray-600 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium mb-2">Canvas is empty</h3>
            <p className="text-sm">Generate an image to get started</p>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Canvas
