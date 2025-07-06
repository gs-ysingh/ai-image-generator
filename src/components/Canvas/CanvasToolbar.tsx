import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  MagnifyingGlassPlusIcon,
  MagnifyingGlassMinusIcon,
  ArrowsPointingOutIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
} from '@heroicons/react/24/outline'
import { RootState } from '../../store/store'
import { setZoom, undo, redo } from '../../store/slices/canvasSlice'
import Button from '../UI/Button'

const CanvasToolbar: React.FC = () => {
  const dispatch = useDispatch()
  const { zoom, historyIndex, history } = useSelector((state: RootState) => state.canvas)

  const handleZoomIn = () => {
    dispatch(setZoom(Math.min(5, zoom * 1.2)))
  }

  const handleZoomOut = () => {
    dispatch(setZoom(Math.max(0.1, zoom / 1.2)))
  }

  const handleZoomReset = () => {
    dispatch(setZoom(1))
  }

  const handleUndo = () => {
    dispatch(undo())
  }

  const handleRedo = () => {
    dispatch(redo())
  }

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  return (
    <div className="absolute top-4 right-4 z-10">
      <div className="flex items-center space-x-2 bg-gray-900/90 backdrop-blur-md rounded-xl p-2 border border-gray-700/50">
        <Button
          onClick={handleUndo}
          disabled={!canUndo}
          variant="ghost"
          size="sm"
          title="Undo"
        >
          <ArrowUturnLeftIcon className="w-4 h-4" />
        </Button>

        <Button
          onClick={handleRedo}
          disabled={!canRedo}
          variant="ghost"
          size="sm"
          title="Redo"
        >
          <ArrowUturnRightIcon className="w-4 h-4" />
        </Button>

        <div className="w-px h-6 bg-gray-600" />

        <Button
          onClick={handleZoomOut}
          variant="ghost"
          size="sm"
          title="Zoom Out"
        >
          <MagnifyingGlassMinusIcon className="w-4 h-4" />
        </Button>

        <Button
          onClick={handleZoomReset}
          variant="ghost"
          size="sm"
          title="Reset Zoom"
        >
          <span className="text-xs font-mono w-8 text-center">
            {Math.round(zoom * 100)}%
          </span>
        </Button>

        <Button
          onClick={handleZoomIn}
          variant="ghost"
          size="sm"
          title="Zoom In"
        >
          <MagnifyingGlassPlusIcon className="w-4 h-4" />
        </Button>

        <div className="w-px h-6 bg-gray-600" />

        <Button
          variant="ghost"
          size="sm"
          title="Fit to Screen"
        >
          <ArrowsPointingOutIcon className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}

export default CanvasToolbar
